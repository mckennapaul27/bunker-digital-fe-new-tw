"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useSession } from "next-auth/react";
import { serverUrl } from "@/config";
import {
  clearRememberedProductId,
  readRememberedProductId,
} from "@/lib/product-intent";

export type Subscription = {
  _id: string;
  stripeSubscriptionId: string;
  productId: string;
  status: string;
  currentPeriodEnd: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
};

type UserResponse = {
  stripeProductsDefault?: string[];
};

const LIVE_STATUSES = ["active", "trialing", "past_due", "incomplete"];
const EXCLUDED_PRODUCT_IDS = ["prod_SZLdKpg0z4yXvz"];

type BillingContextValue = {
  loading: boolean;
  error: string | null;
  subscriptions: Subscription[];
  pending: Product[];
  subscribingId: string | null;
  managingBilling: boolean;
  subscribe: (productId: string) => Promise<void>;
  manageBilling: () => Promise<void>;
  refresh: () => void;
  productName: (productId: string) => string;
  productPrice: (productId: string) => string;
};

const BillingContext = createContext<BillingContextValue | null>(null);

export function useBilling() {
  const value = useContext(BillingContext);
  if (!value) {
    throw new Error("useBilling must be used inside the dashboard");
  }
  return value;
}

export function formatPlanPrice(price: number, currency: string) {
  const code = currency.toLowerCase();
  const symbol = code === "usd" ? "$" : code === "eur" ? "€" : "£";
  const value = Number.isInteger(price) ? String(price) : price.toFixed(2);
  return `${symbol}${value}`;
}

export function BillingProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [pending, setPending] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subscribingId, setSubscribingId] = useState<string | null>(null);
  const [managingBilling, setManagingBilling] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const refresh = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    if (status === "loading") return;
    if (!session?.accessToken) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const token = session.accessToken;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [subsResponse, productsResponse, userResponse] = await Promise.all([
          fetch(`${serverUrl}/api/api-subscriptions/mine`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${serverUrl}/api/api-stripe-products`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${serverUrl}/api/api-users/${session.user?.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!subsResponse.ok) throw new Error("Failed to fetch subscriptions.");
        if (!productsResponse.ok) throw new Error("Failed to fetch products.");

        const subsData: Subscription[] = await subsResponse.json();
        const productsData: Product[] = await productsResponse.json();
        let defaults: string[] = [];

        if (userResponse.ok) {
          const userJson: UserResponse = await userResponse.json();
          if (Array.isArray(userJson.stripeProductsDefault)) {
            defaults = userJson.stripeProductsDefault;
          }
        }

        const storedProductId = readRememberedProductId();
        if (storedProductId && !defaults.includes(storedProductId)) {
          const saved = await persistProduct(token, storedProductId);
          if (saved) {
            defaults = [...defaults, storedProductId];
            clearRememberedProductId();
          }
        } else if (storedProductId) {
          clearRememberedProductId();
        }

        if (cancelled) return;

        const activeIds = subsData
          .filter((sub) => LIVE_STATUSES.includes(sub.status))
          .map((sub) => sub.productId);

        const available = productsData.filter((product) => {
          if (EXCLUDED_PRODUCT_IDS.includes(product.id)) return false;
          if (!defaults.includes(product.id)) return false;
          return !activeIds.includes(product.id);
        });

        setSubscriptions(subsData);
        setProducts(productsData);
        setPending(available);
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load your account.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [session?.accessToken, session?.user?.id, status, reloadKey]);

  const productName = (productId: string) =>
    products.find((product) => product.id === productId)?.name || "Subscription";

  const productPrice = (productId: string) => {
    const product = products.find((item) => item.id === productId);
    return product ? formatPlanPrice(product.price, product.currency) : "";
  };

  const subscribe = async (productId: string) => {
    if (!session?.accessToken) return;
    setSubscribingId(productId);
    setError(null);
    try {
      const res = await fetch(`${serverUrl}/api/api-subscriptions/add-new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.message || "Failed to start payment.");
      }
      window.location.assign(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to start payment.");
      setSubscribingId(null);
    }
  };

  const manageBilling = async () => {
    if (!session?.accessToken) return;
    setManagingBilling(true);
    setError(null);
    try {
      const res = await fetch(`${serverUrl}/api/api-portal/create-session`, {
        method: "POST",
        headers: { Authorization: `Bearer ${session.accessToken}` },
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.message || "Failed to open billing.");
      }
      window.location.assign(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to open billing.");
      setManagingBilling(false);
    }
  };

  const liveSubscriptions = subscriptions.filter((sub) =>
    LIVE_STATUSES.includes(sub.status)
  );

  return (
    <BillingContext.Provider
      value={{
        loading,
        error,
        subscriptions: liveSubscriptions,
        pending,
        subscribingId,
        managingBilling,
        subscribe,
        manageBilling,
        refresh,
        productName,
        productPrice,
      }}
    >
      {children}
    </BillingContext.Provider>
  );
}

async function persistProduct(token: string, productId: string) {
  try {
    const res = await fetch(
      `${serverUrl}/api/api-users/add-stripe-product-default`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}
