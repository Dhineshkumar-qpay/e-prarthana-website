'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {
  CartBookingItem,
  OrderAddress,
  Pooja,
  SankalpamDetails,
  TrackedOrder,
  UserAccount,
} from '@/types';
import { DEFAULT_USER_ORDERS } from '@/data/orders';

const USERS_STORAGE_KEY = 'ep_registered_users';
const CURRENT_USER_KEY = 'ep_current_user';
const ORDERS_STORAGE_KEY = 'ep_user_orders';

export type AuthMode = 'login' | 'register';

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface OrderCheckoutDetails {
  email: string;
  billingInformation: OrderAddress;
  shippingInformation: OrderAddress;
  shippingCost: number;
}

interface ShoppingProduct {
  id: string;
  title: string;
  price: number;
}

interface BookingContextValue {
  cartItems: CartBookingItem[];
  wishlistIds: string[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  activePoojaForModal: Pooja | null;
  setActivePoojaForModal: (pooja: Pooja | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addBooking: (pooja: Pooja, sankalpamDetails?: SankalpamDetails) => void;
  addProductToCart: (product: ShoppingProduct) => void;
  updateQty: (entryKey: string, delta: number) => void;
  removeBooking: (entryKey: string) => void;
  clearCart: () => void;
  orders: TrackedOrder[];
  placeOrdersFromCart: (
    customRef?: string,
    sankalpamMembers?: SankalpamDetails[],
    checkoutDetails?: OrderCheckoutDetails,
  ) => string;
  toggleWishlist: (poojaId: string) => void;
  totalCount: number;
  subtotal: number;
  currentUser: UserAccount | null;
  isAuthReady: boolean;
  isAuthSidebarOpen: boolean;
  setIsAuthSidebarOpen: (open: boolean) => void;
  authRedirectPath: string | null;
  setAuthRedirectPath: (path: string | null) => void;
  authMode: AuthMode;
  setAuthMode: (mode: AuthMode) => void;
  registerUser: (user: UserAccount) => AuthResult;
  loginUser: (email: string, password: string) => AuthResult;
  logoutUser: () => void;
  updateCurrentUser: (updates: Partial<UserAccount>) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartBookingItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activePoojaForModal, setActivePoojaForModal] = useState<Pooja | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [orders, setOrders] = useState<TrackedOrder[]>(DEFAULT_USER_ORDERS);

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [isAuthReady, setIsAuthReady] = useState<boolean>(false);
  const [isAuthSidebarOpen, setIsAuthSidebarOpen] = useState<boolean>(false);
  const [authRedirectPath, setAuthRedirectPath] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem(CURRENT_USER_KEY);
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser) as UserAccount);
      }
      const savedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders) as TrackedOrder[]);
      }
    } catch {
      // Ignore storage access failures
    } finally {
      setIsAuthReady(true);
    }
  }, []);

  const readUsers = (): UserAccount[] => {
    try {
      const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UserAccount[]) : [];
    } catch {
      return [];
    }
  };

  const writeUsers = (users: UserAccount[]) => {
    try {
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage access failures
    }
  };

  const persistCurrentUser = (user: UserAccount | null) => {
    setCurrentUser(user);
    try {
      if (user) {
        window.localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch {
      // Ignore storage access failures
    }
  };

  const registerUser = (newUser: UserAccount): AuthResult => {
    const normalizedEmail = newUser.email.trim().toLowerCase();
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return {
        ok: false,
        error: 'An account with this email address already exists. Please login.',
      };
    }
    const userToStore: UserAccount = {
      ...newUser,
      email: normalizedEmail,
    };
    writeUsers([...users, userToStore]);
    persistCurrentUser(userToStore);
    return { ok: true };
  };

  const loginUser = (email: string, password: string): AuthResult => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!matched) {
      return {
        ok: false,
        error: 'Invalid email address or password. Please check and try again.',
      };
    }
    persistCurrentUser(matched);
    return { ok: true };
  };

  const logoutUser = () => {
    persistCurrentUser(null);
  };

  const updateCurrentUser = (updates: Partial<UserAccount>) => {
    if (!currentUser) return;
    const updatedUser: UserAccount = { ...currentUser, ...updates };
    const users = readUsers().map((u) =>
      u.email.toLowerCase() === currentUser.email.toLowerCase() ? updatedUser : u
    );
    writeUsers(users);
    persistCurrentUser(updatedUser);
  };

  const addBooking = (pooja: Pooja, sankalpamDetails: SankalpamDetails = {}) => {
    const entryKey = `${pooja.id}-${sankalpamDetails.poojaDate || 'standard'}-${sankalpamDetails.gothram || 'general'}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.entryKey === entryKey);
      if (existing) {
        return prev.map((item) =>
          item.entryKey === entryKey ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          entryKey,
          id: pooja.id,
          title: pooja.title,
          temple: sankalpamDetails.selectedTemple || pooja.temple,
          price: pooja.price,
          qty: 1,
          devoteeName: sankalpamDetails.devoteeName || 'Family Sankalpam',
          gothram: sankalpamDetails.gothram || 'To be confirmed',
          nakshatram: sankalpamDetails.nakshatram || 'As per Devotee',
          poojaDate: sankalpamDetails.poojaDate || 'Next Auspicious Muhurat',
        },
      ];
    });
    setIsCartOpen(true);
  };

  const addProductToCart = (product: ShoppingProduct) => {
    const entryKey = `product-${product.id}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.entryKey === entryKey);
      if (existing) {
        return prev.map((item) =>
          item.entryKey === entryKey ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          entryKey,
          id: product.id,
          title: product.title,
          temple: 'Solar Lamps',
          price: product.price,
          qty: 1,
          itemType: 'product',
          devoteeName: '',
          gothram: '',
          nakshatram: '',
          poojaDate: '',
        },
      ];
    });
  };

  const updateQty = (entryKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.entryKey === entryKey ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeBooking = (entryKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.entryKey !== entryKey));
  };

  const clearCart = () => setCartItems([]);

  const placeOrdersFromCart = (
    customRef?: string,
    sankalpamMembers?: SankalpamDetails[],
    checkoutDetails?: OrderCheckoutDetails,
  ): string => {
    const baseRef =
      customRef ||
      `EP-${new Date().getFullYear()}-${String(
        Math.floor(10000 + Math.random() * 89999)
      )}`;
    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
    const cartSubtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const newOrders: TrackedOrder[] = cartItems.map((item, idx) => {
      const memberNames = sankalpamMembers
        ?.map((member) => {
          const name = member.devoteeName?.trim();
          const nakshatram = member.nakshatram?.trim();
          const gothram = member.gothram?.trim();
          if (!name && (!nakshatram || nakshatram === "Don't Know") && !gothram) {
            return null;
          }
          return `${name || "God's Name"} (${nakshatram || "Don't Know"} Nakshatram, ${gothram || item.gothram} Gothram)`;
        })
        .filter((member): member is string => member !== null)
        .join('; ');

      return {
        orderId: cartItems.length > 1 ? `${baseRef}-${idx + 1}` : baseRef,
        email: checkoutDetails?.email || '',
        poojaTitle: item.title,
        temple: item.temple,
        sankalpamName:
          memberNames || `${item.devoteeName} (${item.gothram} Gothram)`,
        poojaDate: item.poojaDate,
        orderedOn: todayLabel,
        amount: item.price * item.qty,
        shippingCost:
          checkoutDetails && cartSubtotal > 0
            ? Math.round(
                (checkoutDetails.shippingCost * item.price * item.qty) /
                  cartSubtotal
              )
            : 0,
        billingInformation: checkoutDetails?.billingInformation,
        shippingInformation: checkoutDetails?.shippingInformation,
        sankalpamMembers: sankalpamMembers
          ?.filter(
            (member) =>
              member.devoteeName?.trim() ||
              member.nakshatram?.trim() ||
              member.gothram?.trim()
          )
          .map((member) => ({
            name: member.devoteeName?.trim() || "God's Name",
            star: member.nakshatram?.trim() || "Don't Know",
            gothram: member.gothram?.trim() || item.gothram,
          })),
        statusLabel: 'Booking Confirmed',
        courierNote:
          'Sankalpam details received by the temple desk. Tracking details will update after performance.',
        steps: [
          { title: 'Booking Confirmed', detail: 'Order & Dakshina received', done: true },
          { title: 'Sankalpam Scheduled', detail: 'Assigning Temple Vedamurthy', done: false },
          { title: 'Archana Performed', detail: `Scheduled for ${item.poojaDate}`, done: false },
          { title: 'Prasadam Shipped', detail: 'Dispatched after ritual', done: false },
        ],
      };
    });

    if (newOrders.length > 0) {
      const updatedOrders = [...newOrders, ...orders];
      setOrders(updatedOrders);
      try {
        window.localStorage.setItem(
          ORDERS_STORAGE_KEY,
          JSON.stringify(updatedOrders)
        );
      } catch {
        // Ignore storage access failures
      }
    }
    clearCart();
    return baseRef;
  };

  const toggleWishlist = (poojaId: string) => {
    setWishlistIds((prev) =>
      prev.includes(poojaId) ? prev.filter((id) => id !== poojaId) : [...prev, poojaId]
    );
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <BookingContext.Provider
      value={{
        cartItems,
        wishlistIds,
        isCartOpen,
        setIsCartOpen,
        activePoojaForModal,
        setActivePoojaForModal,
        searchQuery,
        setSearchQuery,
        addBooking,
        addProductToCart,
        updateQty,
        removeBooking,
        clearCart,
        orders,
        placeOrdersFromCart,
        toggleWishlist,
        totalCount,
        subtotal,
        currentUser,
        isAuthReady,
        isAuthSidebarOpen,
        setIsAuthSidebarOpen,
        authRedirectPath,
        setAuthRedirectPath,
        authMode,
        setAuthMode,
        registerUser,
        loginUser,
        logoutUser,
        updateCurrentUser,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return ctx;
}
