
import heroimage from "../assets/heroimage.avif";
import {
  FaPiggyBank,
  FaBullseye,
  FaWallet,
  FaGift,
  FaCalculator,
  FaChartLine,
  FaCheck,
} from "react-icons/fa6";

import {
  FaBolt,
  FaShieldAlt,
  FaBell,
  FaLandmark,
} from "react-icons/fa";


export { heroimage };

export const navLinks = [
    {
        name: "Features",
        href: "#features",
    }, 
    {
        name: "How it works",
        href: "#how",
    },
    {
        name: "About us",
        href: "#about",
    },
    {
        name: "Pricing",
        href: "#pricing"
    },
    {   name: 'Testimonials', 
        href: '#testimonials', 
    },
]

export const features = [
  {
    icon: <FaPiggyBank className="w-8 h-8 text-white" />,
    title: "Auto-Save Roundups",
    desc: "We round up every purchase to the nearest ₦100 and save the difference automatically."
  },
  {
    icon: <FaBolt className="w-8 h-8 text-white" />,
    title: "Instant Growth",
    desc: "Watch your savings grow daily. No manual transfers, no forgetting."
  },
  {
    icon: <FaShieldAlt className="w-8 h-8 text-white" />,
    title: "Bank-Level Security",
    desc: "Your data and money are protected with 256-bit encryption and CBN licensed partners."
  },
  {
    icon: <FaBell className="w-8 h-8 text-white" />,
    title: "Smart Notifications",
    desc: "Get weekly reports on how much you saved and tips to save more."
  },
  {
  icon: <FaChartLine className="w-8 h-8 text-white" />,
  title: "Savings Insights",
  desc: "Track your spending patterns and discover simple ways to save more every month."
},
{
  icon: <FaBullseye className="w-8 h-8 text-white" />,
  title: "Savings Goals",
  desc: "Set goals for emergencies, travel, or big purchases and monitor your progress in real time."
},
{
  icon: <FaWallet className="w-8 h-8 text-white" />,
  title: "Budget Tracking",
  desc: "Create monthly budgets, monitor expenses, and stay on top of your financial plans."
},
{
  icon: <FaGift className="w-8 h-8 text-white" />,
  title: "Rewards & Challenges",
  desc: "Earn badges and complete savings challenges to stay motivated while building better money habits."
},
]

export const steps = [
  {
    icon: <FaLandmark className="w-10 h-10 text-white" />,
    number: "01",
    title: "Connect Your Bank",
    desc: "Securely link your bank account. We use 256-bit encryption. We never see your password."
  },
  {
    icon: <FaCalculator className="w-10 h-10 text-white" />,
    number: "02", 
    title: "Auto Roundups",
    desc: "Buy coffee for ₦450? We round it up to ₦500 and save ₦50 automatically."
  },
  {
    icon: <FaChartLine className="w-10 h-10 text-white" />,
    number: "03",
    title: "Watch It Grow",
    desc: "Earn up to 15% interest on your savings. Get weekly reports and hit your goals faster."
  },
]

export const plans = [
  {
    name: "Free",
    price: "₦0",
    period: "/month",
    desc: "Perfect for getting started",
    features: [
      "Auto-save roundups",
      "Basic savings insights",
      "1 savings goal",
      "Email support"
    ],
    cta: "Get Started Free",
    popular: false
  },
  {
    name: "Pro",
    price: "₦500",
    period: "/month",
    desc: "For serious savers",
    features: [
      "Everything in Free",
      "Unlimited savings goals",
      "Up to 15% interest rate",
      "Weekly savings reports",
      "Priority customer support",
      "Auto-invest to Treasury Bills"
    ],
    cta: "Start 7-Day Free Trial",
    popular: true
  }
]
export const testimonials = [
  {
    name: "Aisha Bello",
    role: "Marketing Manager, Lagos",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    review: "I was saving ₦0 before SaveSmart. Now I have ₦87,000 in 4 months without even noticing. The roundups are magic!",
    rating: 5
  },
  {
    name: "Chinedu Okoro",
    role: "Software Developer, Abuja",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    review: "Pro plan is worth every ₦500. The 15% interest + auto-invest to T-bills has me earning while I sleep.",
    rating: 5
  },
  {
    name: "Fatima Yusuf",
    role: "Business Owner, Kano",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200",
    review: "Finally an app that understands Nigerian spending. Small small, my emergency fund is complete now. No stress!",
    rating: 5
  }
]
export const footerLinks = {
    Product: ["Features", "How It Works", "Pricing", "Download App"],
    Company: ["About Us", "Careers", "Blog", "Press"],
    Support: ["Help Center", "Contact Us", "FAQs", "Community"],
    Legal: ["Privacy Policy", "Terms of Service", "Security"]
  }