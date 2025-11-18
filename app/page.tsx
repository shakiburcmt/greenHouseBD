"use client";
import {
  ArrowRight,
  CheckCircle,
  Heart,
  Home,
  Info,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Package2,
  Phone,
  Search,
  ShoppingCart,
  Trash2,
  User,
  Users,
  Wallet,
  X,
} from "lucide-react";
import React, { useCallback, useEffect, useMemo, useState } from "react";

// --- Constants & Global Data ---
const PRIMARY_COLOR = "#2d5a2d"; // Dark Green
const ADVICE_COLOR = "#EF4444"; // Red for highlight
const BG_LIGHT = "#f7faf7"; // Light Gray/Green Background
const ITEMS_PER_PAGE = 8; // For shop pagination

// --- OPTIMIZED UNSPLASH IMAGE REPLACEMENTS ---
// Using specific dimensions (w/h) and quality (q=80) for better loading performance.
const LOGO_URL = "/assets/logo.jpg";
const CAROUSEL_IMAGES = ["/assets/1.jpg", "/assets/2.jpg", "/assets/3.jpg"];

const CONTACT_DETAILS = {
  phone: "+8801957135098",
  email: "support@greenhousebd.com",
  corporate_office:
    "House #45, Road #7, Hemayetpur, Savar, Dhaka – 1340, Bangladesh",
};

const CATEGORIES = [
  {
    id: 1,
    name: "অন্দর গাছপালা",
    count: 45,
    image: "/assets/1.jpg",
  },
  {
    id: 2,
    name: "বহিরঙ্গন গাছপালা",
    count: 32,
    image: "/assets/113.jpg",
  },
  {
    id: 3,
    name: "বীজ",
    count: 88,
    image: "/assets/117.jpg",
  },
  {
    id: 4,
    name: "সার",
    count: 55,
    image: "/assets/111.jpg",
  },
  {
    id: 5,
    name: "রোপণ পাত্র",
    count: 64,
    image: "/assets/kk.jpg",
  },
  {
    id: 6,
    name: "সরঞ্জাম",
    count: 21,
    image: "/assets/116.jpg",
  },
  {
    id: 7,
    name: "মাটি ও কম্পোস্ট",
    count: 30,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1000&auto=format&fit=crop",
  },
];

const PRODUCTS = [
  {
    id: 101,
    name: "ZZ Plant",
    price: 650,
    category: "Indoor Plants",
    isFeatured: true,
    isGreenHouseChoice: true,
    description:
      "A low-maintenance air-purifying houseplant, perfect for beginners and low-light areas.",
    imageUrl: "/assets/aa.jpg",
  },
  {
    id: 104,
    name: "Vermicompost (1kg)",
    price: 150,
    category: "Fertilizers",
    isFeatured: true,
    isGreenHouseChoice: false,
    description:
      "Organic fertilizer derived from earthworm casting, excellent for all plants.",
    imageUrl: "/assets/bb.jpg",
  },
  {
    id: 107,
    name: "Cow Dung Fertilizer (2kg)",
    price: 90,
    category: "Fertilizers",
    isFeatured: true,
    isGreenHouseChoice: false,
    description:
      "Aged and powdered cow dung, a traditional source of rich organic nutrients.",
    imageUrl: "/assets/cc.jpg",
  },
  {
    id: 110,
    name: "Vertical Garden Planter",
    price: 2200,
    category: "Pots & Planters",
    isFeatured: true,
    isGreenHouseChoice: false,
    description: "Space-saving multi-tiered planter for urban gardening.",
    imageUrl: "/assets/dd.jpg",
  },
  {
    id: 102,
    name: "Aglaonema",
    price: 920,
    category: "Indoor Plants",
    isFeatured: false,
    isGreenHouseChoice: true,
    description:
      "Known as the Chinese Evergreen, its beautiful foliage adds color to any indoor setting.",
    imageUrl: "/assets/ee.jpg",
  },
  {
    id: 108,
    name: "Liquid Seaweed Extract",
    price: 550,
    category: "Fertilizers",
    isFeatured: false,
    isGreenHouseChoice: true,
    description:
      "Powerful liquid concentrate to boost plant growth and immunity.",
    imageUrl: "/assets/ff.jpg",
  },
  {
    id: 111,
    name: "Gardening Gloves",
    price: 300,
    category: "Tools",
    isFeatured: false,
    isGreenHouseChoice: false,
    description: "Durable and comfortable gardening gloves.",
    imageUrl: "/assets/gg.jpg",
  },
  {
    id: 112,
    name: "Pruning Shears",
    price: 850,
    category: "Tools",
    isFeatured: false,
    isGreenHouseChoice: true,
    description: "High-quality stainless steel pruning shears.",
    imageUrl: "/assets/116.jpg",
  },
  {
    id: 113,
    name: "Organic Potting Soil",
    price: 180,
    category: "Soil & Compost",
    isFeatured: true,
    isGreenHouseChoice: false,
    description: "Rich, organic potting mix for all plants.",
    imageUrl: "/assets/hh.jpg",
  },
  {
    id: 114,
    name: "Rose Seeds Packet",
    price: 120,
    category: "Seeds",
    isFeatured: false,
    isGreenHouseChoice: false,
    description: "Mixed variety rose seeds.",
    imageUrl: "/assets/ii.jpg",
  },
  {
    id: 115,
    name: "Monstera Plant",
    price: 1500,
    category: "Indoor Plants",
    isFeatured: true,
    isGreenHouseChoice: true,
    description: "Trendy Monstera Deliciosa with fenestrated leaves.",
    imageUrl: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  },
  {
    id: 116,
    name: "Neem Oil Spray",
    price: 400,
    category: "Fertilizers",
    isFeatured: true,
    isGreenHouseChoice: false,
    description: "Natural pesticide and fungicide.",
    imageUrl: "/assets/jj.jpg",
  },
  {
    id: 117,
    name: "Terracotta Pot (Medium)",
    price: 450,
    category: "Pots & Planters",
    isFeatured: false,
    isGreenHouseChoice: false,
    description: "Classic breathable terracotta pot.",
    imageUrl: "/assets/kk.jpg",
  },
  {
    id: 118,
    name: "Fiddle Leaf Fig",
    price: 2800,
    category: "Indoor Plants",
    isFeatured: false,
    isGreenHouseChoice: true,
    description: "Stunning large indoor statement plant.",
    imageUrl: "/assets/ll.jpg",
  },
  {
    id: 119,
    name: "Tomato Seeds (Heirloom)",
    price: 75,
    category: "Seeds",
    isFeatured: true,
    isGreenHouseChoice: false,
    description: "High-yield heirloom tomato seeds.",
    imageUrl: "/assets/mm.jpg",
  },
];

const BLOG_POSTS = [
  {
    id: 1,
    title: "ছাদ হোক সবুজ উদ্যান",
    excerpt:
      "দ্রুত নগরায়নের ফলে কমে যাচ্ছে গাছপালা। নির্মাণ হচ্ছে বহুতল ভবন। ইট পাথরের দালানের মাঝে নির্মল প্রকৃতি আর খুঁজে পাওয়া যাচ্ছে না। কিছু মানুষ এর মাঝেও ছাদে কিংবা বারান্দায় গড়ে তুলছে শখের বাগান, নগর জীবনে এক টুকরো সবুজের প্রশান্তি।",
    content:
      "ছাদ বাগান যেমন আপনাকে প্রশান্তি দেবে ঠিক তেমনি ফুল,ফল, সবজির চাহিদা মেটাবে। সেইসাথে আপনি বা আপনার পরিবার পাবেন বুকভরা শ্বাস নেওয়ার সুযোগ। চাইলেই ছাদকে বানিয়ে ফেলা যায় সবুজ স্বর্গোদ্যান। খুব সহজ কয়েকটি বিষয় মাথায় রাখলে আপনিও আপনার ছাদে গড়ে তুলতে পারবেন অনিন্দ্য বাগান।",
    image: "/assets/12.jpg",
  },
  {
    id: 2,
    title: "কেন করবেন ছাদ বাগান",
    excerpt:
      "আমাদের দেশের রাজধানী শহরের উদাহরণ দেওয়া যাক। ঢাকায় সমতলে গাছের সংখ্যা ক্রমাগত কমছে। পুরো ঢাকা শহরের ৬০ শতাংশ জুড়ে রয়েছে দালানকোঠা। ইস্পাত, ফাইবার উন্নতমানের টেকসই গ্লাস দিয়ে নির্মিত হচ্ছে বহুতল বাণিজ্যিক ভবন। সূর্যের তাপ এসব ধাতব ও কাঁচের উপর পড়ে অপরটিতে প্রতিফলিত হচ্ছে।",
    content:
      "পৌনঃপুনিক এসবের ঘটনা ঢাকাকে পরিণত করছে হিট আইল্যান্ডে। ঢাকার পরিবেশ দূষণ বিশ্বের অন্যান্য বড় শহরের তুলনায় অনেক বেশি। অধিক জনসংখ্যা, জলাধার কমে যাওয়া, দ্রুত নগরায়ন, অধিক হারে গাছপালা নিধন ঢাকাকে ক্রমেই বসবাসের অনুপযোগী করে তুলছে।",
    image: "/assets/11.jpg",
  },
  {
    id: 3,
    title: "পরিকল্পিত ছাদ বাগান ও চারা নির্বাচন",
    excerpt:
      "জীব বৈচিত্র্য রক্ষায় প্রয়োজন পরিকল্পিত ছাদ বাগান। দূষণ মুক্ত পরিবেশ গড়ে তুলতে এর বিকল্প নেই। ছাদে বাগান করার ক্ষেত্রে খেয়াল রাখতে হবে এর গাছগুলো যেন বড় না হয়, দেশি গাছ পরিহার করে হাইব্রিড জাতের চারা নির্বাচন করতে হবে।",
    content:
      "ফলজ গাছের ক্ষেত্রে হাইব্রিড বা কলম করা আম্রপালি ও মল্লিকা জাতের আম, পেয়ারা, আপেল কুল, জলপাই, করমচা, শরিফা, আতা, আমড়া, লেবু, ডালিম, পেঁপে, এমনকি কলা গাছও চারা নির্বাচন করুন। বর্তমানে টবে আলফানসো, বেঁটে প্রজাতির বারোমেসে, লতা, ফিলিপাইনের সুপার সুইট, রাঙ্গু আই চাষ করা যেতে পারে। লেবুর মধ্যে কাগজি লেবু, কমলা, মালটা, নারকেলি লেবু, কামকোয়াট, ইরানি লেবু, বাতাবি লেবু খুবই ভালো হয়।",
    image: "/assets/1.jpg",
  },
];

const ADVISORS = [
  {
    id: 1,
    name: "মো: মেহেদী হাসান",
    title: "কৃষি সম্প্রসারণ অফিসার",
    phone: "০১৮৮৮১০৬২৩৭",
    email: "mehedi@greenadvice.com",
    image: "/assets/b.jpg",
  },
  {
    id: 2,
    name: "লিজা আক্তার",
    title: "উদ্ভিদ সংরক্ষণ অফিসার",
    phone: "০১৭৫২২২৮৯৫২",
    email: "liza@greenadvice.com",
    image: "/assets/a.jpg",
  },
  {
    id: 3,
    name: "আব্দুল হালিম",
    title: "অতিরিক্ত কৃষি অফিসার",
    phone: "০১৭১৬৩০৭৫৩৪",
    email: "abdulhalim@greenadvice.com",
    image: "/assets/c.jpg",
  },
];

// --- Utility Components ---

const PrimaryButton = ({
  children,
  onClick,
  className = "",
  icon: Icon,
  disabled = false,
  type = "button",
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    type={type}
    className={`flex items-center justify-center space-x-2 px-4 py-3 text-sm font-semibold tracking-wider text-white uppercase transition duration-300 rounded-lg shadow-md ${
      disabled
        ? "bg-gray-400 cursor-not-allowed"
        : "hover:bg-green-700 hover:shadow-lg"
    } ${className}`}
    style={{ backgroundColor: disabled ? "#9ca3af" : PRIMARY_COLOR }}
  >
    {Icon && <Icon className="w-5 h-5" />}
    <span>{children}</span>
  </button>
);

const Input = ({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  className = "",
  maxLength,
}) => (
  <div className={`space-y-1 ${className}`}>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      maxLength={maxLength}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm"
    />
  </div>
);

const Textarea = ({
  label,
  id,
  value,
  onChange,
  placeholder,
  required = false,
  className = "",
}) => (
  <div className={`space-y-1 ${className}`}>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows="4"
      required={required}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm"
    ></textarea>
  </div>
);

const ProductCard = ({
  product,
  onViewDetails,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}) => (
  <div className="overflow-hidden bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 group">
    <div className="relative overflow-hidden">
      <img
        src={product.imageUrl}
        alt={product.name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://placehold.co/400x400/ccc/333?text=${product.name}`;
        }}
        className="object-cover w-full h-48 sm:h-64 transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center p-3 space-x-2 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => onViewDetails(product.id)}
          className="p-3 text-white transition duration-300 bg-gray-800 rounded-full opacity-75 hover:opacity-100"
          title="Quick View"
        >
          <Search className="w-5 h-5" />
        </button>
        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`p-3 transition duration-300 rounded-full ${
            isInWishlist
              ? "text-red-500 bg-white"
              : "text-white bg-gray-800 opacity-75 hover:opacity-100"
          }`}
          title="Wishlist"
        >
          <Heart
            className="w-5 h-5"
            fill={isInWishlist ? "currentColor" : "none"}
          />
        </button>
      </div>
    </div>
    <div className="p-4 space-y-2">
      <p className="text-xs text-gray-500 capitalize">{product.category}</p>
      <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
        {product.name}
      </h3>
      <p
        className="text-2xl font-bold text-gray-900"
        style={{ color: PRIMARY_COLOR }}
      >
        ৳{product.price.toLocaleString("en-IN")}
      </p>
      <PrimaryButton
        onClick={() => onAddToCart(product.id)}
        className="w-full mt-2"
        icon={ShoppingCart}
      >
        Add to Cart
      </PrimaryButton>
    </div>
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center py-6">
    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
      {title}
    </h2>
    <p className="mt-2 text-lg font-medium" style={{ color: PRIMARY_COLOR }}>
      {subtitle}
    </p>
  </div>
);

// --- Reusable Wishlist Component for Dashboard and Standalone Page ---

const WishlistPageContent = ({
  navigate,
  handleAddToCart,
  handleToggleWishlist,
  wishlist,
}) => {
  const wishlistItems = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="space-y-6 pt-4">
      <h4 className="text-2xl font-bold text-gray-800 border-b pb-3">
        My Wishlist ({wishlistItems.length})
      </h4>
      {wishlistItems.length === 0 ? (
        <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
          <Heart className="w-10 h-10 mx-auto mb-3 text-gray-400" />
          Your wishlist is empty. Start adding products from the shop!
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {wishlistItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={() => navigate("product", product.id)}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              isInWishlist={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Main Application Component ---

const App = () => {
  // --- State Initialization (Reading from localStorage for persistence) ---
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // State for E-commerce data (Persisted)
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart")) || []
  );
  const [wishlist, setWishlist] = useState(
    () => JSON.parse(localStorage.getItem("wishlist")) || []
  );
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("user")) || null
  );
  const [dummyOrders, setDummyOrders] = useState(
    () => JSON.parse(localStorage.getItem("orders")) || []
  );

  // State for UI/Flow
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [loginError, setLoginError] = useState("");
  const [isLoginModalOpen, setIsLoginModalToOpen] = useState(false);

  // NEW: State for newsletter subscription
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);

  // --- Persistence Effects (Writing to localStorage) ---
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(dummyOrders));
  }, [dummyOrders]);

  // --- Utility Functions ---

  const navigate = useCallback((page, productId = null, query = null) => {
    setCurrentPage(page);
    setSelectedProductId(productId);
    setSearchTerm(query || "");
    setIsMobileMenuOpen(false);
    // Reset checkout flow if navigating away from it
    if (page !== "checkout") {
      setCheckoutStep(1);
    }
    // Scroll to top for page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const getProductById = useCallback(
    (id) => PRODUCTS.find((p) => p.id === id),
    []
  );

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const product = getProductById(item.productId);
      return total + (product ? product.price * item.qty : 0);
    }, 0);
  }, [cart, getProductById]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.qty, 0);
  }, [cart]);

  const isLoggedIn = useMemo(() => !!user, [user]);

  // --- E-commerce Logic ---
  const handleAddToCart = (productId, qty = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.productId === productId
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.productId === productId ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prevCart, { productId, qty }];
    });
  };

  const handleUpdateCart = (productId, newQty) => {
    if (newQty <= 0) {
      setCart((prevCart) =>
        prevCart.filter((item) => item.productId !== productId)
      );
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.productId === productId ? { ...item, qty: newQty } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.productId !== productId)
    );
  };

  const handleToggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      }
      return [...prevWishlist, productId];
    });
  };

  // FIXED: Newsletter subscription handler - prevent form submission default
  const handleNewsletterSubscribe = (e) => {
    e.preventDefault();

    if (!newsletterEmail.trim()) {
      setSubscriptionStatus({
        type: "error",
        message: "Please enter your email address",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setSubscriptionStatus({
        type: "error",
        message: "Please enter a valid email address",
      });
      return;
    }

    // Simulate API call
    setSubscriptionStatus({
      type: "success",
      message: "Thank you for subscribing to our newsletter!",
    });

    // Clear the input field
    setNewsletterEmail("");

    // Clear status after 5 seconds
    setTimeout(() => {
      setSubscriptionStatus(null);
    }, 5000);
  };

  // --- Auth Logic ---
  const getRegisteredUsers = () => {
    return JSON.parse(localStorage.getItem("registeredUsers") || "[]");
  };

  const handleLogin = (email, password) => {
    setLoginError("");
    const users = getRegisteredUsers();
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      setIsLoginModalToOpen(false);
      navigate("dashboard");
    } else {
      setLoginError("Invalid credentials or user not registered.");
    }
  };

  const handleRegister = (name, email, password) => {
    setLoginError("");
    const users = getRegisteredUsers();
    if (users.find((u) => u.email === email)) {
      setLoginError("This email is already registered.");
      return false;
    }
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
      address: "Default Address, Dhaka, Bangladesh",
    };
    users.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(users));

    // After registration, set success message for the user to see before logging in
    setLoginError("Registration successful! Please log in.");
    return true;
  };

  const handleLogout = () => {
    setUser(null);
    navigate("home");
  };

  // FIXED: Edit profile function for dashboard
  const handleEditProfile = () => {
    const newName = prompt("Enter your new name:", user.name);
    const newAddress = prompt("Enter your new address:", user.address);

    if (newName || newAddress) {
      const updatedUser = {
        ...user,
        name: newName || user.name,
        address: newAddress || user.address,
      };
      setUser(updatedUser);
      alert("Profile updated successfully!");
    }
  };

  // --- Component Definitions ---

  const Header = () => {
    const [searchQuery, setSearchQuery] = useState(searchTerm);
    const [searchResults, setSearchResults] = useState([]);

    const handleSearchChange = (e) => {
      const query = e.target.value;
      setSearchQuery(query);
      if (query.length > 0) {
        const lowerCaseQuery = query.toLowerCase();
        const results = PRODUCTS.filter((p) =>
          p.name.toLowerCase().includes(lowerCaseQuery)
        ).slice(0, 5);
        setSearchResults(results);
      } else {
        setSearchResults([]);
      }
    };

    const handleSearchSubmit = (e) => {
      e.preventDefault();
      if (searchQuery) {
        navigate("shop", null, searchQuery);
      }
      setSearchResults([]);
    };

    const handleSuggestionClick = (productName) => {
      setSearchQuery(productName);
      setSearchResults([]);
      navigate("shop", null, productName);
    };

    // Update local search state if global searchTerm changes
    useEffect(() => {
      setSearchQuery(searchTerm);
    }, [searchTerm]);

    return (
      <header className="sticky top-0 z-50 shadow-lg transition-all duration-300 bg-white">
        <div className="container px-4 py-4 mx-auto sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                className="p-2 text-gray-700 rounded-lg lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
              <h1
                className="text-3xl font-extrabold cursor-pointer"
                onClick={() => navigate("home")}
                style={{ color: PRIMARY_COLOR }}
              >
                <img
                  src={LOGO_URL}
                  alt="GreenHouseBD Logo"
                  className="h-10 w-auto cursor-pointer"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/150x40/${PRIMARY_COLOR.slice(
                      1
                    )}/ffffff?text=Logo`;
                  }}
                />
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex lg:space-x-8">
              {renderNavLinks(true)}
            </nav>

            {/* Search and Icons */}
            <div className="flex items-center space-x-4">
              {/* Desktop Search Bar with Live Suggestions */}
              <div className="relative hidden w-64 lg:block">
                <form onSubmit={handleSearchSubmit}>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full py-2 pl-10 pr-4 text-sm border-2 border-gray-100 rounded-full focus:ring-green-500 focus:border-green-500"
                  />
                  <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                </form>
                {searchResults.length > 0 && (
                  <div className="absolute left-0 right-0 z-50 bg-white border border-gray-200 rounded-lg shadow-xl mt-1 max-h-60 overflow-y-auto">
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSuggestionClick(product.name)}
                        className="flex items-center p-3 space-x-3 cursor-pointer hover:bg-gray-50 transition duration-150"
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-8 h-8 object-cover rounded"
                        />
                        <span className="text-sm font-medium text-gray-800">
                          {product.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => navigate("wishlist")}
                className="relative p-2 text-gray-600 rounded-full hover:text-green-700 transition duration-300"
                title="Wishlist"
              >
                <Heart className="w-6 h-6" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => navigate("cart")}
                className="relative p-2 text-gray-600 rounded-full hover:text-green-700 transition duration-300"
                title="Shopping Cart"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </button>

              <button
                onClick={() =>
                  isLoggedIn
                    ? navigate("dashboard")
                    : setIsLoginModalToOpen(true)
                }
                className="p-2 text-gray-600 rounded-full hover:text-green-700 transition duration-300"
                title={isLoggedIn ? "User Dashboard" : "Login / Register"}
              >
                <User className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-18 w-full h-screen p-4 overflow-y-auto bg-white lg:hidden z-40">
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col space-y-3">
              {renderNavLinks(false)}
              <div className="pt-4 mt-4 border-t">
                <Input placeholder="Search products..." className="w-full" />
              </div>
            </nav>
          </div>
        )}
      </header>
    );
  };

  const renderNavLinks = (isDesktop) => {
    const baseClass = `font-medium hover:text-green-700 transition duration-300 ${
      isDesktop ? "text-gray-700" : "text-xl py-2"
    }`;

    return (
      <>
        <a href="#" onClick={() => navigate("home")} className={baseClass}>
          Home
        </a>
        <a href="#" onClick={() => navigate("shop")} className={baseClass}>
          Shop
        </a>
        <a href="#" onClick={() => navigate("packages")} className={baseClass}>
          Package
        </a>
        <a
          href="#"
          onClick={() => navigate("advice")}
          className={`${baseClass} font-extrabold px-3 py-1 rounded-full text-white transition duration-300 hover:bg-red-700`}
          style={{ backgroundColor: ADVICE_COLOR }}
        >
          পরামর্শ নিন
        </a>
        <a href="#" onClick={() => navigate("blog")} className={baseClass}>
          Blogs
        </a>
        <a href="#" onClick={() => navigate("about")} className={baseClass}>
          About Us
        </a>
        <a href="#" onClick={() => navigate("contact")} className={baseClass}>
          Contact
        </a>
        {isLoggedIn && (
          <a
            href="#"
            onClick={() => navigate("dashboard")}
            className={baseClass}
          >
            Dashboard
          </a>
        )}
        {isLoggedIn && (
          <a
            href="#"
            onClick={handleLogout}
            className={baseClass}
            style={{ color: "#ef4444" }}
          >
            Logout
          </a>
        )}
      </>
    );
  };

  const Footer = () => (
    <footer className="pt-12 bg-gray-50" style={{ backgroundColor: BG_LIGHT }}>
      <div className="container px-4 mx-auto sm:px-6 lg:px-8">
        {/* Statistics Section */}
        <div
          className="p-8 my-8 rounded-xl shadow-2xl"
          style={{ backgroundColor: PRIMARY_COLOR }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 text-white">
            <div className="md:col-span-2 flex items-center">
              <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                We work to find the peace of your lost greenery.
              </h3>
            </div>
            <div className="grid grid-cols-2 col-span-1 lg:col-span-3 gap-y-6">
              {[
                { count: "2020", label: "FOUNDING YEAR" },
                { count: "275", label: "FINISHED PROJECTS" },
                { count: "26", label: "COMPANY WE SERVED" },
                { count: "1", label: "OFFICES" },
                { count: "16", label: "TEAM MEMBERS" },
                { count: "43", label: "PROJECTS COMPLETED" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="space-y-1 p-2 border-r border-b border-white/20 last:border-b-0 md:last:border-r-0 lg:odd:border-r lg:even:border-r-0 lg:even:last:border-r"
                >
                  <p className="text-3xl font-extrabold">{item.count}</p>
                  <p className="text-sm font-medium opacity-75">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 py-8 lg:grid-cols-5">
          {/* Col 1: Logo & About */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <h2
              className="text-2xl font-extrabold"
              style={{ color: PRIMARY_COLOR }}
            >
              GreenHouse BD
            </h2>
            <p className="text-sm text-gray-600">
              Your one-stop shop for all gardening and agro needs in Bangladesh.
              Promoting a greener, eco-friendly lifestyle.
            </p>
            <div className="flex space-x-3">
              {["facebook", "instagram", "linkedin"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="p-2 text-gray-600 rounded-full bg-white hover:text-green-700 transition duration-300 shadow-md"
                >
                  <span className="w-5 h-5 capitalize">
                    {icon[0].toUpperCase()}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Contact Info
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />{" "}
                <span>{CONTACT_DETAILS.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />{" "}
                <span>{CONTACT_DETAILS.email}</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />{" "}
                <span>
                  {CONTACT_DETAILS.corporate_office
                    .split(", ")
                    .slice(-2)
                    .join(", ")}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Useful Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Useful Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Privacy Policy", "FAQs", "Terms", "Contact", "About"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-green-700"
                      onClick={() =>
                        link === "Contact"
                          ? navigate("contact")
                          : navigate("about")
                      }
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 4: Recent Posts & Newsletter */}
          <div className="col-span-2 space-y-4 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900">
              Newsletter & Blog
            </h3>
            <p className="text-sm text-gray-600">
              Subscribe for gardening tips and updates.
            </p>

            {/* FIXED: Newsletter form - removed sticky positioning that was causing jump */}
            <div>
              <form onSubmit={handleNewsletterSubscribe} className="flex mt-2">
                <input
                  type="email"
                  placeholder="Your Email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-l-lg focus:ring-green-500 focus:border-green-500"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center space-x-2 px-4 py-2 text-sm font-semibold tracking-wider text-white uppercase transition duration-300 rounded-r-lg shadow-md hover:bg-green-700 hover:shadow-lg"
                  style={{ backgroundColor: PRIMARY_COLOR }}
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>Subscribe</span>
                </button>
              </form>
            </div>

            {/* Subscription Status */}
            {subscriptionStatus && (
              <div
                className={`p-3 mt-2 text-sm font-medium rounded-lg ${
                  subscriptionStatus.type === "success"
                    ? "bg-green-100 text-green-700 border border-green-200"
                    : "bg-red-100 text-red-700 border border-red-200"
                }`}
              >
                {subscriptionStatus.type === "success" ? (
                  <CheckCircle className="w-4 h-4 inline mr-2" />
                ) : (
                  <X className="w-4 h-4 inline mr-2" />
                )}
                {subscriptionStatus.message}
              </div>
            )}

            <ul className="pt-2 space-y-2 text-sm text-gray-600">
              {BLOG_POSTS.slice(0, 2).map((post) => (
                <li key={post.id} className="truncate">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("blog");
                    }}
                    className="hover:text-green-700 font-medium"
                    style={{ color: PRIMARY_COLOR }}
                  >
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar / Copyright */}
        <div className="py-4 mt-8 text-center border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Payment Methods: <Wallet className="w-5 h-5 inline mx-2" /> Visa,
            Mastercard, bKash, Nagad
          </p>
          <p className="mt-2 text-sm text-gray-500">
            © 2025 GreenHouse BD | All Rights Reserved | Developed by 4 Members
          </p>
        </div>
      </div>
    </footer>
  );

  const ImageCarousel = () => {
    const [current, setCurrent] = React.useState(0);

    React.useEffect(() => {
      const timer = setInterval(() => {
        setCurrent((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
      }, 5000);
      return () => clearInterval(timer);
    }, []);

    return (
      <section className="relative h-[60vh] overflow-hidden">
        {CAROUSEL_IMAGES.map((imageUrl, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url('${imageUrl}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-xl shadow-2xl">
                <h2 className="text-4xl sm:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  Nurture Your{" "}
                  <span style={{ color: PRIMARY_COLOR }}>Green Dream</span>
                </h2>
                <p className="text-xl text-gray-700 mb-6">
                  Premium Plants, Seeds, and Tools delivered across Bangladesh.
                </p>
                <PrimaryButton
                  onClick={() => navigate("shop")}
                  icon={ArrowRight}
                  className="animate-pulse"
                >
                  Shop Now & Start Gardening
                </PrimaryButton>
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  };

  const HomePage = () => {
    const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
    const greenHouseChoice = PRODUCTS.filter((p) => p.isGreenHouseChoice).slice(
      0,
      4
    );

    return (
      <main className="min-h-screen">
        <ImageCarousel />

        {/* Featured Categories */}
        <section className="py-16 bg-white">
          <SectionHeader
            title="FEATURED CATEGORIES"
            subtitle="Our Movement for a Green Bangladesh"
          />
          <div className="container px-4 mx-auto sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="overflow-hidden text-center bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 cursor-pointer group"
                  onClick={() => navigate("shop", null)}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="object-cover w-full h-32 transition duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/400x300/ccc/333?text=${cat.name}`;
                    }}
                  />
                  <div className="p-3">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {cat.count} Products
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
          <SectionHeader
            title="FEATURED PRODUCTS"
            subtitle="Top-rated items loved by our gardening community"
          />
          <div className="container px-4 mx-auto sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={() => navigate("product", product.id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isInWishlist={wishlist.includes(product.id)}
                />
              ))}
            </div>
            <div className="mt-10 text-center">
              <PrimaryButton onClick={() => navigate("shop")}>
                View All Products
              </PrimaryButton>
            </div>
          </div>
        </section>

        {/* GreenHouse Choice Section */}
        <section className="py-16 bg-white">
          <SectionHeader
            title="কৃষি কর্মকর্তাগণের পছন্দের পণ্য"
            subtitle="Our curated premium and recommended selections"
          />
          <div className="container px-4 mx-auto sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {greenHouseChoice.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={() => navigate("product", product.id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isInWishlist={wishlist.includes(product.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Blog/News Section */}
        <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
          <SectionHeader
            title="কৃষি নিয়ে আজকের গুরুত্বপূর্ণ পোস্ট"
            subtitle="জ্ঞান বৃদ্ধি করতে লিখাগুলো পড়তে পারেন"
          />
          <div className="container px-4 mx-auto sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="overflow-hidden bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-500"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="object-cover w-full h-48"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/400x250/ccc/333?text=Blog+Post`;
                    }}
                  />
                  <div className="p-5 space-y-3">
                    <h4 className="text-xl font-semibold text-gray-900 line-clamp-2">
                      {post.title}
                    </h4>
                    <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>
                    <a
                      href="#"
                      onClick={() => navigate("blog")}
                      className="inline-flex items-center font-medium hover:text-green-700"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  };

  const ShopPage = () => {
    const [sort, setSort] = useState("popularity");
    const [filterCategory, setFilterCategory] = useState("All");
    const [filterPrice, setFilterPrice] = useState(3000);
    const [currentPageShop, setCurrentPageShop] = useState(1);

    const fullFilteredList = useMemo(() => {
      let list = PRODUCTS.filter((p) => p.price <= filterPrice);

      if (searchTerm) {
        const lowerCaseQuery = searchTerm.toLowerCase();
        list = list.filter((p) =>
          p.name.toLowerCase().includes(lowerCaseQuery)
        );
      }

      if (filterCategory !== "All") {
        list = list.filter((p) => p.category === filterCategory);
      }

      if (sort === "price_low_high") {
        list.sort((a, b) => a.price - b.price);
      } else if (sort === "price_high_low") {
        list.sort((a, b) => b.price - a.price);
      }
      return list;
    }, [filterCategory, filterPrice, sort, searchTerm]);

    useEffect(() => {
      setCurrentPageShop(1);
    }, [searchTerm]);

    const totalPages = Math.ceil(fullFilteredList.length / ITEMS_PER_PAGE);
    const startIndex = (currentPageShop - 1) * ITEMS_PER_PAGE;
    const paginatedProducts = fullFilteredList.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

    const handlePageChange = (page) => {
      setCurrentPageShop(page);
      window.scrollTo({ top: 300, behavior: "smooth" });
    };

    const handleResetFilters = () => {
      setFilterCategory("All");
      setFilterPrice(3000);
      setSort("popularity");
      setSearchTerm("");
      setCurrentPageShop(1);
    };

    const renderPagination = () => {
      const pageNumbers = [];
      const maxPagesToShow = 5;
      let startPage = Math.max(
        1,
        currentPageShop - Math.floor(maxPagesToShow / 2)
      );
      const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

      if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }

      return (
        <nav className="inline-flex rounded-md shadow-sm -space-x-px">
          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-4 py-2 text-sm font-medium border ${
                page === currentPageShop
                  ? `text-white`
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
              style={
                page === currentPageShop
                  ? { backgroundColor: PRIMARY_COLOR }
                  : {}
              }
            >
              {page}
            </button>
          ))}
        </nav>
      );
    };

    return (
      <main className="container min-h-screen px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <h2
          className="text-4xl font-bold text-gray-900 mb-8"
          style={{ color: PRIMARY_COLOR }}
        >
          Our Shop
        </h2>
        {searchTerm && (
          <div className="p-4 mb-6 bg-green-50 border border-green-200 rounded-lg">
            <p className="font-semibold text-green-800">
              Showing results for: "{searchTerm}"
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          {/* Filtering Sidebar */}
          <aside className="p-6 space-y-6 bg-white border border-gray-100 rounded-xl shadow-lg h-fit">
            <h3 className="mb-4 text-xl font-semibold text-gray-800 border-b pb-2">
              Filter Products
            </h3>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Category
              </label>
              <select
                value={filterCategory}
                onChange={(e) => {
                  setFilterCategory(e.target.value);
                  setCurrentPageShop(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Price Range (Max ৳{filterPrice})
              </label>
              <input
                type="range"
                min="0"
                max="3000"
                value={filterPrice}
                onChange={(e) => {
                  setFilterPrice(e.target.value);
                  setCurrentPageShop(1);
                }}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
                style={{ accentColor: PRIMARY_COLOR }}
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>৳0</span>
                <span>৳3000+</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <PrimaryButton
                onClick={handleResetFilters}
                className="w-full bg-gray-600 hover:bg-gray-700"
                style={{ backgroundColor: "rgb(75, 85, 99)" }}
              >
                Reset Filters
              </PrimaryButton>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {/* Sorting Dropdown */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm font-medium text-gray-700">
                Showing {Math.min(fullFilteredList.length, startIndex + 1)} -{" "}
                {Math.min(fullFilteredList.length, startIndex + ITEMS_PER_PAGE)}{" "}
                of {fullFilteredList.length} results
              </p>
              <div className="flex items-center">
                <label
                  htmlFor="sort"
                  className="mr-3 text-sm font-medium text-gray-700"
                >
                  Sort By:
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                >
                  <option value="popularity">Popularity</option>
                  <option value="newest">Newest</option>
                  <option value="price_low_high">Price: Low to High</option>
                  <option value="price_high_low">Price: High to Low</option>
                </select>
              </div>
            </div>

            {fullFilteredList.length === 0 ? (
              <div className="p-10 text-center text-gray-500 bg-white rounded-xl shadow-md">
                No products found matching your criteria.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={() => navigate("product", product.id)}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-10">
                {renderPagination()}
              </div>
            )}
          </div>
        </div>
      </main>
    );
  };

  const ProductDetailsPage = () => {
    const product = getProductById(selectedProductId);
    const [qty, setQty] = useState(1);

    if (!product) {
      return (
        <div className="p-16 text-center text-red-500">Product not found.</div>
      );
    }

    const relatedProducts = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);

    const isInWishlist = wishlist.includes(product.id);

    return (
      <main className="container min-h-screen px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="lg:sticky lg:top-28">
            <img
              src={product.imageUrl}
              alt={product.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://placehold.co/600x600/ccc/333?text=Image+Missing`;
              }}
              className="w-full rounded-xl shadow-2xl object-cover aspect-square"
            />
            <div className="flex mt-4 space-x-2">
              {[1, 2, 3].map((i) => (
                <img
                  key={i}
                  src={product.imageUrl}
                  alt={`${product.name} view ${i}`}
                  className="w-20 h-20 border-2 border-gray-200 rounded-lg object-cover cursor-pointer hover:border-green-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/80x80/ccc/333?text=View+${i}`;
                  }}
                />
              ))}
            </div>
          </div>

          {/* Product Info & Actions */}
          <div className="space-y-6">
            <p className="text-sm text-gray-500 capitalize">
              {product.category}
            </p>
            <h2 className="text-4xl font-extrabold text-gray-900">
              {product.name}
            </h2>
            <p className="text-5xl font-bold" style={{ color: PRIMARY_COLOR }}>
              ৳{product.price.toLocaleString("en-IN")}
            </p>

            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center space-x-2 text-sm font-medium">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Availability: In Stock</span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <label className="font-medium text-gray-700">Quantity:</label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-2 text-xl font-semibold text-gray-700 transition duration-150 rounded-l-lg hover:bg-gray-100"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.max(1, parseInt(e.target.value) || 1))
                  }
                  className="w-16 text-center border-x py-2 text-gray-700 focus:outline-none"
                />
                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-4 py-2 text-xl font-semibold text-gray-700 transition duration-150 rounded-r-lg hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <PrimaryButton
                onClick={() => handleAddToCart(product.id, qty)}
                icon={ShoppingCart}
                className="w-full sm:w-auto"
              >
                Add to Cart
              </PrimaryButton>
              <PrimaryButton
                onClick={() => {
                  handleAddToCart(product.id, qty);
                  navigate("checkout");
                }}
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600"
                style={{ backgroundColor: "#10b981" }}
              >
                Buy Now
              </PrimaryButton>
              <button
                onClick={() => handleToggleWishlist(product.id)}
                className={`p-4 transition duration-300 rounded-lg border-2 ${
                  isInWishlist
                    ? "border-red-500 text-red-500 bg-red-50"
                    : "border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500"
                }`}
                title="Wishlist"
              >
                <Heart
                  className="w-6 h-6"
                  fill={isInWishlist ? "currentColor" : "none"}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-3xl font-bold text-gray-900">
              Related Products
            </h3>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onViewDetails={() => navigate("product", p.id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isInWishlist={wishlist.includes(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    );
  };

  const CartPage = () => {
    const cartItems = cart
      .map((item) => ({
        ...item,
        product: getProductById(item.productId),
      }))
      .filter((item) => item.product);

    return (
      <main className="container min-h-screen px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <h2
          className="text-4xl font-bold text-gray-900 mb-8"
          style={{ color: PRIMARY_COLOR }}
        >
          Shopping Cart
        </h2>

        {cartItems.length === 0 ? (
          <div className="p-16 text-center bg-white rounded-xl shadow-lg">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-xl text-gray-600">Your cart is empty.</p>
            <PrimaryButton
              onClick={() => navigate("shop")}
              className="mt-6"
              icon={ArrowRight}
            >
              Go to Shop
            </PrimaryButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center p-4 bg-white border border-gray-100 rounded-xl shadow-lg"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg mr-4"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/80x80/ccc/333?text=Product`;
                    }}
                  />
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {item.product.category}
                    </p>
                    <p
                      className="text-xl font-bold"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      ৳{(item.product.price * item.qty).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() =>
                          handleUpdateCart(item.productId, item.qty - 1)
                        }
                        className="px-3 py-1 text-lg font-semibold text-gray-700 transition duration-150 rounded-l-lg hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center border-x py-1 text-gray-700">
                        {item.qty}
                      </span>
                      <button
                        onClick={() =>
                          handleUpdateCart(item.productId, item.qty + 1)
                        }
                        className="px-3 py-1 text-lg font-semibold text-gray-700 transition duration-150 rounded-r-lg hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemoveFromCart(item.productId)}
                      className="p-2 text-red-500 rounded-full hover:bg-red-50 transition duration-300"
                      title="Remove"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="p-6 space-y-6 bg-white border border-gray-100 rounded-xl shadow-lg h-fit">
              <h3 className="text-2xl font-bold text-gray-900 border-b pb-3">
                Cart Summary
              </h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItemCount} items)</span>
                  <span className="font-semibold">
                    ৳{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Shipping (Standard)</span>
                  <span className="font-semibold">৳100</span>
                </div>
                <div
                  className="flex justify-between text-xl font-bold pt-2"
                  style={{ color: PRIMARY_COLOR }}
                >
                  <span>Total (incl. shipping)</span>
                  <span>৳{(cartTotal + 100).toLocaleString("en-IN")}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <PrimaryButton
                  onClick={() => navigate("checkout")}
                  className="w-full"
                  icon={Lock}
                  disabled={cart.length === 0}
                >
                  Proceed to Checkout
                </PrimaryButton>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  };

  const CheckoutPage = () => {
    const [shippingDetails, setShippingDetails] = useState({
      name: user?.name || "",
      phone: "01784925624",
      address: user?.address || "",
      city: "Dhaka",
      zip: "1205",
    });
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [cardDetails, setCardDetails] = useState({
      number: "",
      cvv: "",
      expiry: "",
    });
    const [paymentErrorMessage, setPaymentErrorMessage] = useState("");

    const totalPayable = cartTotal + 100;

    const handleShippingChange = (e) => {
      setShippingDetails({ ...shippingDetails, [e.target.id]: e.target.value });
    };

    const handleCardChange = (e) => {
      let { id, value } = e.target;
      if (id === "number") {
        value = value.replace(/\D/g, "");
        if (value.length > 16) value = value.slice(0, 16);
        value = value.match(/.{1,4}/g)?.join(" ") || "";
      }
      if (id === "cvv" || id === "expiry") {
        value = value.replace(/\D/g, "");
        if (id === "expiry" && value.length > 4) value = value.slice(0, 4);
        if (id === "cvv" && value.length > 4) value = value.slice(0, 4);
      }
      setCardDetails({ ...cardDetails, [id]: value });
    };

    const handleCheckoutSubmit = (e) => {
      e.preventDefault();
      setPaymentErrorMessage("");

      if (checkoutStep === 1) {
        if (
          shippingDetails.name &&
          shippingDetails.phone &&
          shippingDetails.address
        ) {
          setCheckoutStep(2);
        } else {
          setPaymentErrorMessage(
            "Please fill in all required shipping details to continue."
          );
        }
      } else if (checkoutStep === 2) {
        const simulateSuccess = () => {
          const newOrder = {
            id: `GHBD-${(Math.random() * 100000).toFixed(0)}`,
            date: new Date().toISOString().split("T")[0],
            status: "Placed",
            total: totalPayable,
            items: cart.map((item) => ({
              name: getProductById(item.productId)?.name || "Unknown Product",
              qty: item.qty,
            })),
          };
          setDummyOrders((prev) => [newOrder, ...prev]);
          setCart([]);
          setCheckoutStep(3);
        };

        if (
          paymentMethod === "cod" ||
          paymentMethod === "bkash" ||
          paymentMethod === "nagad"
        ) {
          simulateSuccess();
        } else if (paymentMethod === "card") {
          const isCardValid =
            cardDetails.number.replace(/\s/g, "").length === 16 &&
            cardDetails.cvv.length >= 3 &&
            cardDetails.expiry.length === 4;
          if (isCardValid) {
            simulateSuccess();
          } else {
            setPaymentErrorMessage(
              "Payment failed. Card number must be 16 digits, and Expiry/CVV must be valid."
            );
          }
        }
      }
    };

    if (checkoutStep === 3) {
      const latestOrder = dummyOrders[0];

      return (
        <div className="container min-h-screen px-4 py-16 mx-auto sm:px-6 lg:px-8">
          <div className="max-w-xl p-10 mx-auto text-center bg-white border border-green-100 rounded-xl shadow-2xl space-y-4">
            <CheckCircle className="w-20 h-20 mx-auto text-green-500" />
            <h2 className="text-3xl font-bold text-gray-900">
              Thank You for Your Order!
            </h2>
            <p className="text-gray-600">
              Your order has been successfully placed.
            </p>
            <p
              className="text-xl font-semibold"
              style={{ color: PRIMARY_COLOR }}
            >
              Order ID: {latestOrder?.id || "N/A"}
            </p>
            <p className="text-sm text-gray-500">
              You can track this order from your dashboard.
            </p>
            <PrimaryButton
              onClick={() => navigate("home")}
              className="mt-6"
              icon={Home}
            >
              Continue Shopping
            </PrimaryButton>
          </div>
        </div>
      );
    }

    return (
      <main className="container min-h-screen px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <h2
          className="text-4xl font-bold text-gray-900 mb-8"
          style={{ color: PRIMARY_COLOR }}
        >
          Checkout
        </h2>

        <div className="flex items-center justify-center space-x-4 mb-10">
          {[
            { step: 1, name: "Shipping" },
            { step: 2, name: "Payment" },
          ].map((s) => (
            <React.Fragment key={s.step}>
              <div
                className={`flex items-center space-x-2 ${
                  checkoutStep >= s.step ? "text-green-600" : "text-gray-400"
                }`}
              >
                <div
                  className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${
                    checkoutStep >= s.step ? `text-white` : "bg-gray-200"
                  }`}
                  style={
                    checkoutStep >= s.step
                      ? { backgroundColor: PRIMARY_COLOR }
                      : {}
                  }
                >
                  {s.step}
                </div>
                <span className="hidden sm:inline font-medium">{s.name}</span>
              </div>
              {s.step === 1 && (
                <div
                  className={`w-12 h-0.5 ${
                    checkoutStep > 1 ? "" : "bg-gray-300"
                  }`}
                  style={
                    checkoutStep > 1 ? { backgroundColor: PRIMARY_COLOR } : {}
                  }
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <form
          onSubmit={handleCheckoutSubmit}
          className="grid grid-cols-1 gap-10 lg:grid-cols-3"
        >
          {/* Main Content Area */}
          <div className="lg:col-span-2 p-6 bg-white border border-gray-100 rounded-xl shadow-lg">
            {checkoutStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 border-b pb-3">
                  1. Shipping Details
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input
                    id="name"
                    label="Full Name"
                    value={shippingDetails.name}
                    onChange={handleShippingChange}
                    required
                  />
                  <Input
                    id="phone"
                    label="Phone Number"
                    type="tel"
                    value={shippingDetails.phone}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
                <Input
                  id="address"
                  label="Full Address"
                  value={shippingDetails.address}
                  onChange={handleShippingChange}
                  required
                />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input
                    id="city"
                    label="City"
                    value={shippingDetails.city}
                    onChange={handleShippingChange}
                    required
                  />
                  <Input
                    id="zip"
                    label="Zip Code"
                    value={shippingDetails.zip}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
              </div>
            )}

            {checkoutStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 border-b pb-3">
                  2. Payment Method
                </h3>

                {paymentErrorMessage && (
                  <div className="p-3 text-sm text-red-700 bg-red-100 border border-red-200 rounded-lg">
                    {paymentErrorMessage}
                  </div>
                )}

                {/* Payment Options */}
                <div className="space-y-3">
                  {["cod", "card", "bkash", "nagad"].map((method) => (
                    <label
                      key={method}
                      className={`flex items-center p-4 border rounded-xl cursor-pointer transition duration-200 ${
                        method === paymentMethod
                          ? "border-green-500 ring-2 ring-green-100"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={method === paymentMethod}
                        onChange={() => setPaymentMethod(method)}
                        className="w-5 h-5 text-green-600 focus:ring-green-500"
                        style={{ accentColor: PRIMARY_COLOR }}
                      />
                      <span className="ml-3 font-medium text-gray-800 capitalize">
                        {method === "cod"
                          ? "Cash on Delivery (COD)"
                          : method === "card"
                          ? "Credit/Debit Card (Visa/Master)"
                          : method}
                      </span>
                    </label>
                  ))}
                </div>

                {/* Card Details Form */}
                {paymentMethod === "card" && (
                  <div className="p-4 mt-4 space-y-4 bg-gray-50 rounded-lg border">
                    <p className="text-sm font-semibold text-gray-700">
                      Card Payment
                    </p>
                    <Input
                      id="number"
                      label="Card Number (16 digits required)"
                      type="text"
                      value={cardDetails.number}
                      onChange={handleCardChange}
                      required
                      placeholder="XXXX XXXX XXXX XXXX"
                      maxLength="19"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        id="expiry"
                        label="Expiry (MMYY)"
                        type="text"
                        value={cardDetails.expiry}
                        onChange={handleCardChange}
                        required
                        placeholder="MMYY"
                        maxLength="4"
                      />
                      <Input
                        id="cvv"
                        label="CVV"
                        type="text"
                        value={cardDetails.cvv}
                        onChange={handleCardChange}
                        required
                        placeholder="***"
                        maxLength="4"
                      />
                    </div>
                  </div>
                )}

                {/* Mobile Banking Placeholder */}
                {(paymentMethod === "bkash" || paymentMethod === "nagad") && (
                  <div className="p-4 mt-4 space-y-2 bg-gray-50 rounded-lg border">
                    <p className="font-semibold text-gray-800">
                      {paymentMethod} Payment
                    </p>
                    <p className="text-sm text-gray-600">
                      Simulated: Click "Confirm Order" to proceed to the success
                      page.
                    </p>
                  </div>
                )}
              </div>
            )}
            <div className="flex justify-between pt-6 mt-6 border-t">
              <PrimaryButton
                type="button"
                onClick={() =>
                  checkoutStep === 2 ? setCheckoutStep(1) : navigate("cart")
                }
                className="bg-gray-500 hover:bg-gray-600"
                style={{ backgroundColor: "rgb(107, 114, 128)" }}
              >
                {checkoutStep === 1 ? "Return to Cart" : "Back to Shipping"}
              </PrimaryButton>
              <PrimaryButton type="submit" icon={ArrowRight}>
                {checkoutStep === 1 ? "Continue to Payment" : "Confirm Order"}
              </PrimaryButton>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="p-6 space-y-6 bg-white border border-gray-100 rounded-xl shadow-lg h-fit">
            <h3 className="text-2xl font-bold text-gray-900 border-b pb-3">
              Order Summary
            </h3>
            {cart.map((item) => {
              const product = getProductById(item.productId);
              return (
                product && (
                  <div
                    key={item.productId}
                    className="flex justify-between items-center text-sm text-gray-700"
                  >
                    <span className="truncate">
                      {product.name} (x{item.qty})
                    </span>
                    <span className="font-semibold">
                      ৳{(product.price * item.qty).toLocaleString("en-IN")}
                    </span>
                  </div>
                )
              );
            })}
            <div className="space-y-2 pt-4 border-t border-gray-200 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">
                  ৳{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">৳100</span>
              </div>
              <div
                className="flex justify-between text-xl font-bold pt-2"
                style={{ color: PRIMARY_COLOR }}
              >
                <span>Total Payable</span>
                <span>৳{totalPayable.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </form>
      </main>
    );
  };

  const UserDashboard = () => {
    const [dashboardTab, setDashboardTab] = useState("profile");

    const OrdersTab = () => (
      <div className="space-y-6">
        <h4 className="text-2xl font-bold text-gray-800 border-b pb-3">
          Order History & Tracking
        </h4>
        {dummyOrders.length === 0 ? (
          <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
            <Package2 className="w-10 h-10 mx-auto mb-3 text-gray-400" />
            You haven't placed any orders yet.
          </div>
        ) : (
          <>
            <div className="p-3 text-sm font-medium text-gray-700 bg-yellow-50 rounded-lg border border-yellow-200">
              <Info className="w-4 h-4 inline mr-2" /> Live tracking is
              simulated. Status updates are for display only.
            </div>
            {dummyOrders.map((order) => (
              <div
                key={order.id}
                className="p-5 bg-white border border-gray-200 rounded-xl shadow-md"
              >
                <div className="flex justify-between items-start border-b pb-2 mb-2">
                  <p className="text-lg font-semibold text-gray-800">
                    Order ID: {order.id}
                  </p>
                  <p
                    className={`px-3 py-1 text-sm font-bold rounded-full ${
                      order.status === "Placed"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {order.status}
                  </p>
                </div>
                <p className="text-sm text-gray-500">Date: {order.date}</p>

                {/* Simple Order Tracking Display */}
                <div className="mt-4 pt-2 border-t border-gray-100">
                  <p
                    className="font-medium mb-2"
                    style={{ color: PRIMARY_COLOR }}
                  >
                    Current Status:{" "}
                    <span className="text-gray-700">{order.status}</span>
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>
                      Order Placed{" "}
                      <CheckCircle
                        className={`w-4 h-4 inline ml-1 ${
                          order.status === "Placed"
                            ? "text-blue-500"
                            : "text-gray-300"
                        }`}
                      />
                    </span>
                    <span>Processing...</span>
                    <span>Out for Delivery</span>
                    <span>Delivered</span>
                  </div>
                </div>

                <p
                  className="text-2xl font-bold mt-4"
                  style={{ color: PRIMARY_COLOR }}
                >
                  Total: ৳{order.total.toLocaleString("en-IN")}
                </p>
                <div className="mt-3 pt-3 border-t">
                  <p className="font-medium text-gray-700">Items:</p>
                  <ul className="list-disc list-inside text-sm text-gray-600">
                    {order.items.map((item, index) => (
                      <li key={index}>
                        {item.name} (x{item.qty})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    );

    const ProfileTab = () => (
      <div className="space-y-6">
        <h4 className="text-2xl font-bold text-gray-800 border-b pb-3">
          Profile Info & Address
        </h4>
        <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-md space-y-4">
          <p className="text-lg font-semibold text-gray-800">
            Name: <span className="font-normal">{user.name}</span>
          </p>
          <p className="text-lg font-semibold text-gray-800">
            Email: <span className="font-normal">{user.email}</span>
          </p>
          <p className="text-lg font-semibold text-gray-800 border-t pt-4 mt-4">
            Shipping Address:
          </p>
          <p className="text-gray-600">{user.address}</p>
          {/* FIXED: Edit Details button now works */}
          <PrimaryButton
            onClick={handleEditProfile}
            className="bg-gray-500 hover:bg-gray-600"
            style={{ backgroundColor: "rgb(107, 114, 128)" }}
          >
            Edit Details
          </PrimaryButton>
        </div>
      </div>
    );

    if (!user) return null;

    return (
      <main className="container min-h-screen px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <h2
          className="text-4xl font-bold text-gray-900 mb-8"
          style={{ color: PRIMARY_COLOR }}
        >
          Welcome, {user.name}!
        </h2>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          {/* Sidebar Navigation */}
          <aside className="p-6 space-y-3 bg-white border border-gray-100 rounded-xl shadow-lg h-fit">
            <button
              onClick={() => setDashboardTab("profile")}
              className={`w-full text-left flex items-center p-3 rounded-lg font-medium transition duration-200 ${
                dashboardTab === "profile"
                  ? `text-white`
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              style={
                dashboardTab === "profile"
                  ? { backgroundColor: PRIMARY_COLOR }
                  : {}
              }
            >
              <User className="w-5 h-5 mr-3" /> Profile Info
            </button>
            <button
              onClick={() => setDashboardTab("orders")}
              className={`w-full text-left flex items-center p-3 rounded-lg font-medium transition duration-200 ${
                dashboardTab === "orders"
                  ? `text-white`
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              style={
                dashboardTab === "orders"
                  ? { backgroundColor: PRIMARY_COLOR }
                  : {}
              }
            >
              <Package2 className="w-5 h-5 mr-3" /> Order History
            </button>
            <button
              onClick={() => setDashboardTab("wishlist")}
              className={`w-full text-left flex items-center p-3 rounded-lg font-medium transition duration-200 ${
                dashboardTab === "wishlist"
                  ? `text-white`
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              style={
                dashboardTab === "wishlist"
                  ? { backgroundColor: PRIMARY_COLOR }
                  : {}
              }
            >
              <Heart className="w-5 h-5 mr-3" /> Wishlist ({wishlist.length})
            </button>
            <div className="pt-4 border-t">
              <PrimaryButton
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600"
                style={{ backgroundColor: "#ef4444" }}
              >
                Logout
              </PrimaryButton>
            </div>
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {dashboardTab === "profile" && <ProfileTab />}
            {dashboardTab === "orders" && <OrdersTab />}
            {dashboardTab === "wishlist" && (
              <WishlistPageContent
                navigate={navigate}
                handleAddToCart={handleAddToCart}
                handleToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            )}
          </div>
        </div>
      </main>
    );
  };

  const SimplePage = ({ title, icon: Icon, content }) => (
    <main className="container min-h-screen px-4 py-16 mx-auto sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto p-10 bg-white rounded-xl shadow-2xl">
        <div
          className="flex items-center space-x-4 mb-8 border-b pb-4"
          style={{ borderColor: PRIMARY_COLOR }}
        >
          <Icon className="w-10 h-10" style={{ color: PRIMARY_COLOR }} />
          <h2 className="text-4xl font-extrabold text-gray-900">{title}</h2>
        </div>
        <div className="prose max-w-none text-gray-700">{content}</div>
      </div>
    </main>
  );

  const BlogPage = () => {
    const [expandedPost, setExpandedPost] = useState(null);

    return (
      <main className="container min-h-screen px-4 py-16 mx-auto sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto p-6 md:p-10 bg-white rounded-xl shadow-2xl">
          <div
            className="flex items-center space-x-4 mb-8 border-b pb-4"
            style={{ borderColor: PRIMARY_COLOR }}
          >
            <MessageCircle
              className="w-10 h-10"
              style={{ color: PRIMARY_COLOR }}
            />
            <h2 className="text-4xl font-extrabold text-gray-900">
              Our Gardening Blogs
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <div
                key={post.id}
                className="overflow-hidden bg-gray-50 rounded-xl shadow-lg border border-gray-100"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-48"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/400x250/ccc/333?text=Blog+Post`;
                  }}
                />
                <div className="p-5 space-y-3">
                  <h3
                    className="text-xl font-bold line-clamp-2"
                    style={{ color: PRIMARY_COLOR }}
                  >
                    {post.title}
                  </h3>
                  <div className="text-gray-700">
                    {expandedPost === post.id ? (
                      <p className="text-sm transition-all duration-300">
                        {post.content}
                      </p>
                    ) : (
                      <p className="text-sm line-clamp-3 transition-all duration-300">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      setExpandedPost(expandedPost === post.id ? null : post.id)
                    }
                    className="flex items-center text-sm font-medium hover:text-green-700"
                    style={{ color: PRIMARY_COLOR }}
                  >
                    {expandedPost === post.id ? "Show Less" : "Read More"}{" "}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 pt-4 text-center border-t border-gray-200 text-gray-500">
            Check back soon for more gardening tips and eco-lifestyle guides!
          </p>
        </div>
      </main>
    );
  };

  const AdvicePage = () => {
    const [requestStatus, setRequestStatus] = useState(null);

    const handleRequestConsultation = (advisorName) => {
      setRequestStatus(null);
      setTimeout(() => {
        setRequestStatus({
          status: "success",
          message: `আপনার অনুরোধটি সফলভাবে গ্রহণ করা হয়েছে! ${advisorName} শীঘ্রই আপনার সাথে যোগাযোগ করবেন।`,
        });
        setTimeout(() => setRequestStatus(null), 5000);
      }, 1000);
    };

    return (
      <main className="container min-h-screen px-4 py-16 mx-auto sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto p-6 md:p-10 bg-white rounded-xl shadow-2xl">
          <div
            className="flex items-center space-x-4 mb-8 border-b pb-4"
            style={{ borderColor: PRIMARY_COLOR }}
          >
            <Users className="w-10 h-10" style={{ color: PRIMARY_COLOR }} />
            <h2 className="text-4xl font-extrabold text-gray-900">
              যেসকল কৃষি কর্মকর্তাগণ পরামর্শ দিচ্ছেন
            </h2>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Need expert guidance? Contact our certified Agriculture Officers for
            personalized advice on soil health, pest control, and optimal
            planting techniques.
          </p>

          {requestStatus && (
            <div
              className={`p-4 mb-6 rounded-lg ${
                requestStatus.status === "success"
                  ? "bg-green-100 text-green-700 border border-green-200"
                  : "bg-red-100 text-red-700 border border-red-200"
              }`}
            >
              <div className="flex items-center font-semibold">
                {requestStatus.status === "success" ? (
                  <CheckCircle className="w-5 h-5 mr-2" />
                ) : (
                  <Info className="w-5 h-5 mr-2" />
                )}
                {requestStatus.message}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {ADVISORS.map((advisor) => (
              <div
                key={advisor.id}
                className="p-6 bg-green-50 rounded-xl shadow-md border-t-4"
                style={{ borderColor: PRIMARY_COLOR }}
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={advisor.image}
                    alt={advisor.name}
                    className="w-16 h-16 rounded-full object-cover border-2"
                    style={{ borderColor: PRIMARY_COLOR }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/100x100/${PRIMARY_COLOR.slice(
                        1
                      )}/ffffff?text=${advisor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}`;
                    }}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {advisor.name}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      {advisor.title}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                  <p className="font-semibold text-gray-800">
                    Specialty:{" "}
                    <span className="font-normal text-gray-600">
                      {advisor.title}
                    </span>
                  </p>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{advisor.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{advisor.email}</span>
                  </div>
                </div>
                <PrimaryButton
                  onClick={() => handleRequestConsultation(advisor.name)}
                  className="w-full mt-5 bg-green-500 hover:bg-green-600"
                >
                  Request Consultation
                </PrimaryButton>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            রিকুয়েস্ট কনসালটেশন বাটনে ক্লিক করে অপেক্ষা করুন। আপনার সাথে খুব
            শীঘ্রয় কৃষি কর্মকর্তা যোগাযোগ করবেন।
          </p>
        </div>
      </main>
    );
  };

  const ContactUsPage = () => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.name && formData.email && formData.subject) {
        setStatus("sent");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus("error");
      }
    };

    const contactDetails = [
      {
        icon: MapPin,
        title: "Corporate Office",
        detail: CONTACT_DETAILS.corporate_office,
      },
      { icon: Mail, title: "Email", detail: CONTACT_DETAILS.email },
      { icon: Phone, title: "Call", detail: CONTACT_DETAILS.phone },
    ];

    return (
      <main className="container min-h-screen px-4 py-16 mx-auto sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto p-6 md:p-10 bg-white rounded-xl shadow-2xl">
          <h2
            className="text-4xl font-extrabold text-gray-900 mb-10 text-center"
            style={{ color: PRIMARY_COLOR }}
          >
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left Column: Contact Details */}
            <div className="space-y-10 lg:pr-10 lg:border-r lg:border-gray-100">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex space-x-5 items-start">
                  <div
                    className="p-3 rounded-full shadow-md flex-shrink-0"
                    style={{
                      backgroundColor: BG_LIGHT,
                      color: PRIMARY_COLOR,
                    }}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h3 className="text-xl font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-gray-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Contact Form */}
            <div className="space-y-6 lg:pl-10">
              <h3 className="text-2xl font-bold text-gray-900 border-b pb-3">
                Messages For Any Questions
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  id="name"
                  label="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  id="email"
                  label="Your email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Input
                  id="subject"
                  label="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                <Textarea
                  id="message"
                  label="Your message (optional)"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                />

                {status === "sent" && (
                  <div className="flex items-center p-3 text-sm font-semibold text-green-700 bg-green-100 rounded-lg">
                    <CheckCircle className="w-5 h-5 mr-2" /> Message sent
                    successfully! We will get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center p-3 text-sm font-semibold text-red-700 bg-red-100 rounded-lg">
                    <X className="w-5 h-5 mr-2" /> Please fill in all required
                    fields (Name, Email, Subject).
                  </div>
                )}

                <PrimaryButton
                  type="submit"
                  className="w-full mt-4"
                  icon={MessageCircle}
                >
                  Send Message
                </PrimaryButton>
              </form>
            </div>
          </div>
        </div>
      </main>
    );
  };

  const LoginRegisterModal = () => {
    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
      e.preventDefault();
      setLoginError("");

      if (mode === "login") {
        handleLogin(email, password);
      } else {
        const success = handleRegister(name, email, password);
        if (success) {
          setMode("login");
          setName("");
          setPassword("");
        }
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="w-full max-w-md p-8 m-4 bg-white rounded-xl shadow-2xl relative">
          <button
            onClick={() => setIsLoginModalToOpen(false)}
            className="absolute p-2 text-gray-500 top-4 right-4 hover:text-gray-800"
          >
            <X className="w-6 h-6" />
          </button>
          <h3
            className="text-3xl font-bold text-gray-900 mb-6 border-b pb-3 text-center"
            style={{ color: PRIMARY_COLOR }}
          >
            {mode === "login" ? "Login" : "Register"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password (min 6 chars)"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              maxLength="16"
            />

            {loginError && (
              <p className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
                {loginError}
              </p>
            )}
            <PrimaryButton type="submit" className="w-full">
              {mode === "login" ? "Sign In" : "Register Account"}
            </PrimaryButton>
          </form>

          <p className="mt-6 text-sm text-center text-gray-600">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setLoginError("");
                setEmail("");
                setPassword("");
                setName("");
              }}
              className="font-medium hover:text-green-700 ml-1"
              style={{ color: PRIMARY_COLOR }}
            >
              {mode === "login" ? "Register Now" : "Login"}
            </button>
          </p>
        </div>
      </div>
    );
  };

  // --- Main Router Function ---
  const renderPage = () => {
    switch (currentPage) {
      case "shop":
        return <ShopPage />;
      case "product":
        return <ProductDetailsPage />;
      case "cart":
        return <CartPage />;
      case "checkout":
        return cart.length === 0 && checkoutStep !== 3 ? (
          <CartPage />
        ) : (
          <CheckoutPage />
        );
      case "dashboard":
        return isLoggedIn ? <UserDashboard /> : <HomePage />;
      case "wishlist":
        return (
          <SimplePage
            title="My Wishlist"
            icon={Heart}
            content={
              <WishlistPageContent
                navigate={navigate}
                handleAddToCart={handleAddToCart}
                handleToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            }
          />
        );
      case "about":
        return (
          <SimplePage
            title="About GreenHouse BD"
            icon={Info}
            content={
              <div
                className="w-full bg-gradient-to-br from-green-50 to-green-100 py-16 px-6 lg:px-20"
                style={{ color: PRIMARY_COLOR }}
              >
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  {/* LEFT SIDE – ABOUT */}
                  <div className="space-y-8">
                    <h2
                      className="text-3xl md:text-4xl font-extrabold mb-4"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      About GreenHouse BD
                    </h2>

                    <p className="text-gray-800 leading-relaxed text-lg">
                      GreenHouse BD is the largest landscaping and gardening
                      platform in Bangladesh. With rapid urbanization and rising
                      population, greening is decreasing day by day— especially
                      in major cities like Dhaka. Concrete structures have
                      replaced natural spaces, causing loss of greenery, fresh
                      air, and wildlife shelters.
                    </p>

                    <p className="text-gray-800 leading-relaxed text-lg">
                      To restore ecological balance, GreenHouse BD plants fruit,
                      flower, vegetable, herbal, and beautification plants
                      across rooftops, riversides, roadsides, corporate offices,
                      and government/non-government institutions. We are
                      committed to bringing back the beauty and health of the
                      city through sustainable planting.
                    </p>

                    {/* ✨ Extra Features */}
                    <div className="mt-6">
                      <h3
                        className="text-xl font-semibold mb-4 border-b-2 border-green-700 inline-block pb-1"
                        style={{ color: PRIMARY_COLOR }}
                      >
                        What We Do
                      </h3>
                      <ul className="space-y-4">
                        {[
                          "Rooftop gardening & urban greening",
                          "Landscape design for homes & offices",
                          "Tree plantation & maintenance services",
                          "Corporate & community greening projects",
                        ].map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-3 cursor-pointer transition transform hover:scale-105 hover:text-green-700"
                            style={{ color: "#374151" }}
                          >
                            <span
                              className="w-4 h-4 rounded-full"
                              style={{ backgroundColor: PRIMARY_COLOR }}
                            />
                            <p className="text-lg font-medium">{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* RIGHT SIDE – MISSION & VISION */}
                  <div
                    className="bg-white shadow-xl rounded-xl p-8 space-y-10"
                    style={{ borderLeft: `6px solid ${PRIMARY_COLOR}` }}
                  >
                    <section>
                      <h3
                        className="text-2xl font-bold mb-3"
                        style={{ color: PRIMARY_COLOR }}
                      >
                        Our Mission
                      </h3>
                      <p className="text-gray-800 leading-relaxed text-lg">
                        To make Bangladesh greener by promoting modern gardening
                        solutions, sustainable plantation, and eco-friendly
                        landscaping services that improve the quality of life
                        for communities across the country.
                      </p>
                    </section>

                    <section>
                      <h3
                        className="text-2xl font-bold mb-3"
                        style={{ color: PRIMARY_COLOR }}
                      >
                        Our Vision
                      </h3>
                      <p className="text-gray-800 leading-relaxed text-lg">
                        GreenHouse BD is working for a clean, green, and healthy
                        Bangladesh— built together with people who love nature
                        and believe in a greener future.
                      </p>
                    </section>

                    <section>
                      <h3
                        className="text-2xl font-bold mb-3"
                        style={{ color: PRIMARY_COLOR }}
                      >
                        Our Values
                      </h3>
                      <ul className="space-y-3 text-gray-800 text-lg">
                        <li>🌿 Sustainability & Eco-Responsibility</li>
                        <li>🤝 Customer-Focused Service</li>
                        <li>💚 Honesty & Transparency</li>
                        <li>🌱 Love & Respect for Nature</li>
                      </ul>
                    </section>
                  </div>
                </div>
              </div>
            }
          />
        );
      case "contact":
        return <ContactUsPage />;
      case "blog":
        return <BlogPage />;
      case "advice":
        return <AdvicePage />;
      case "packages":
        return (
          <SimplePage
            title="Gardening Packages"
            icon={Package}
            content={
              <div className="space-y-6">
                <p>
                  Explore our specially curated gardening packages, perfect for
                  beginners, urban dwellers, and enthusiasts!
                </p>
                <ul className="mt-4 space-y-3">
                  <li className="p-4 bg-gray-50 border rounded-lg">
                    <h4
                      className="font-bold text-xl"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      Urban Starter Pack (৳1,999)
                    </h4>
                    <p className="text-gray-700">
                      Includes: 3 Indoor Plants, Ready Mix Soil (5kg), Small
                      Trowel, 3 Pots.
                    </p>
                  </li>
                  <li className="p-4 bg-gray-50 border rounded-lg">
                    <h4
                      className="font-bold text-xl"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      Fertilizer Pro Kit (৳1,250)
                    </h4>
                    <p className="text-gray-700">
                      Includes: Vermicompost (2kg), Cow Dung Fertilizer (2kg),
                      Liquid Seaweed Extract.
                    </p>
                  </li>
                </ul>
                <p className="mt-4">
                  Contact us to create a custom package tailored to your needs!
                </p>
              </div>
            }
          />
        );
      case "home":
      default:
        return <HomePage />;
    }
  };

  // --- Main Render ---
  return (
    <div
      className="min-h-screen font-sans antialiased text-gray-800"
      style={{ backgroundColor: BG_LIGHT }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
          body {
            font-family: 'Inter', sans-serif;
          }
        `}
      </style>
      <Header />
      <div className="flex-grow">{renderPage()}</div>
      <Footer />
      {isLoginModalOpen && <LoginRegisterModal />}
    </div>
  );
};

export default App;
