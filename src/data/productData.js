export const productData = [
  {
    id: 1,
    name: "Lafz Apple Cider Vinegar Shampoo",
    nameBn: "লাফজ অ্যাপল সাইডার ভিনেগার শ্যাম্পু",
    shortDes:
      "Nourishing shampoo enriched with Apple Cider Vinegar to cleanse and balance scalp health.",
    shortDesBn:
      "অ্যাপল সাইডার ভিনেগার সমৃদ্ধ পুষ্টিকর শ্যাম্পু যা মাথার ত্বক পরিষ্কার ও ভারসাম্য রক্ষা করে।",
    description:
      "Lafz Apple Cider Vinegar Shampoo gently cleanses your scalp, removes buildup, and restores natural shine. Ideal for daily use on all hair types.",
    descriptionBn:
      "লাফজ অ্যাপল সাইডার ভিনেগার শ্যাম্পু মাথার ত্বককে নরমভাবে পরিষ্কার করে, জমে থাকা ময়লা দূর করে এবং চুলের প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে। সব ধরনের চুলের জন্য উপযুক্ত।",

    additionalInfo: [
      {
        feature: "Size",
        featureBn: "সাইজ",
        details: "50ml, 100ml, 200ml, 350ml, 500ml",
        detailsBn: "৫০ মিলি, ১০০ মিলি, ২০০ মিলি, ৩৫০ মিলি, ৫০০ মিলি",
      },
      {
        feature: "Type",
        featureBn: "ধরন",
        details: "Liquid Shampoo",
        detailsBn: "লিকুইড শ্যাম্পু",
      },
      {
        feature: "Hair Type",
        featureBn: "চুলের ধরন",
        details: "All",
        detailsBn: "সব ধরনের",
      },
      {
        feature: "Shelf Life",
        featureBn: "সংরক্ষণের সময়সীমা",
        details: "24 Months",
        detailsBn: "২৪ মাস",
      },
      {
        feature: "Origin",
        featureBn: "উত্পত্তি",
        details: "Malaysia",
        detailsBn: "মালয়েশিয়া",
      },
      {
        feature: "Safety",
        featureBn: "নিরাপত্তা",
        details: "Sulfate-Free, Paraben-Free",
        detailsBn: "সালফেট-মুক্ত, প্যারাবেন-মুক্ত",
      },
    ],

    brand: "Lafz",
    brandBn: "লাফজ",
    category: "Personal Care",
    categoryBn: "পার্সোনাল কেয়ার",
    subcategory: "Shampoo",
    subcategoryBn: "শ্যাম্পু",

    ratings: 4.8,
    ratingsBn: "রেটিং: ৪.৮",
    totalReview: 5,
    totalReviewBn: "৫টি রিভিউ",

    reviews: [
      {
        user: "Nusrat Jahan",
        userBn: "নুসরাত জাহান",
        userImage: "/images/avatar.png",
        rating: 5,
        comment: "Very refreshing smell and smooth hair after use.",
        commentBn: "গন্ধটা খুবই রিফ্রেশিং, ব্যবহার করার পর চুল মসৃণ হয়ে যায়।",
      },
      {
        user: "Sabbir Rahman",
        userBn: "সাব্বির রহমান",
        userImage: "/images/avatar.png",
        rating: 4,
        comment:
          "Love this shampoo! My hair feels so fresh and smooth. Love this shampoo! My hair feels so fresh and smooth.Love this shampoo! My hair feels so fresh and smooth. Love this shampoo! My hair feels so fresh and smooth.",
        commentBn: "চুল পরিষ্কার করে, তৈলাক্ত মাথার ত্বকের জন্য দারুণ কাজ করে।",
      },
    ],

    // 🧴 Sizes with price + discount
    sizes: [
      {
        label: "50ml",
        labelBn: "৫০ মিলি",
        CustomerSalePrice: 250,
        CustomerSalePriceBn: "২৫০",
        CustomerRegularPrice: 300,
        CustomerRegularPriceBn: "৩০০",
        WholeSalePrice: [
          {
            "1-50": 200,
            "51-100": 190,
            "100+": 180,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "২০০",
            "৫১-১০০": "১৯০",
            "১০০+": "১৮০",
          },
        ],
        discount: "Save 17%",
        discountBn: "ছাড় ১৭%",
      },
      {
        label: "100ml",
        labelBn: "১০০ মিলি",
        CustomerSalePrice: 450,
        CustomerSalePriceBn: "৪৫০",
        CustomerRegularPrice: 530,
        CustomerRegularPriceBn: "৫৩০",
        WholeSalePrice: [
          {
            "1-50": 400,
            "51-100": 380,
            "100+": 360,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "৪০০",
            "৫১-১০০": "৩৮০",
            "১০০+": "৩৬০",
          },
        ],
        discount: "Save 15%",
        discountBn: "ছাড় ১৫%",
      },
      {
        label: "200ml",
        labelBn: "২০০ মিলি",
        CustomerSalePrice: 980,
        CustomerSalePriceBn: "৯৮০",
        CustomerRegularPrice: 1440,
        CustomerRegularPriceBn: "১৪৪০",
        WholeSalePrice: [
          {
            "1-50": 900,
            "51-100": 870,
            "100+": 840,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "৯০০",
            "৫১-১০০": "৮৭০",
            "১০০+": "৮৪০",
          },
        ],
        discount: "Save 32%",
        discountBn: "ছাড় ৩২%",
      },
    ],

    // 🎨 Colors with images
    colors: [
      {
        color: "Amber Brown",
        colorBn: "অ্যাম্বার ব্রাউন",
        colorCode: "#B25E3B",
        images: [
          "/images/carousels/products/three.png",
          "/images/carousels/products/four.png",
          "/images/carousels/products/one.png",
          "/images/carousels/products/two.png",
        ],
      },
      {
        color: "White",
        colorBn: "সাদা",
        colorCode: "#FFFFFF",
        images: [
          "/images/carousels/products/four.png",
          "/images/carousels/products/one.png",
          "/images/carousels/products/two.png",
          "/images/carousels/products/three.png",
        ],
      },
      {
        color: "Black",
        colorBn: "কালো",
        colorCode: "#000000",
        images: [
          "/images/carousels/products/one.png",
          "/images/carousels/products/two.png",
          "/images/carousels/products/three.png",
          "/images/carousels/products/four.png",
        ],
      },
    ],

    // 👇 Default image (first render)
    image: "/images/carousels/products/one.png",
  },
  {
    id: 2,
    name: "Lafz Herbal Conditioner",
    nameBn: "লাফজ হার্বাল কন্ডিশনার",
    shortDes:
      "Herbal conditioner that nourishes and detangles hair for silky smoothness.",
    shortDesBn:
      "হার্বাল কন্ডিশনার যা চুলকে পুষ্টি দেয় এবং জট খোলে, মসৃণতা বাড়ায়।",
    description:
      "Lafz Herbal Conditioner is infused with natural herbs to hydrate and soften your hair, making it easy to comb and style.",
    descriptionBn:
      "লাফজ হার্বাল কন্ডিশনার প্রাকৃতিক ভেষজ দিয়ে তৈরি, যা চুলকে হাইড্রেট করে এবং নরম করে, চিরুনি করা এবং স্টাইল করা সহজ করে।",

    brand: "Lafz",
    brandBn: "লাফজ",
    category: "Personal Care",
    categoryBn: "পার্সোনাল কেয়ার",
    subcategory: "Conditioner",
    subcategoryBn: "কন্ডিশনার",

    ratings: 4.7,
    totalReview: 8,

    reviews: [
      {
        user: "Ayesha Khan",
        userBn: "আয়েশা খান",
        rating: 5,
        comment: "Leaves hair soft and manageable.",
        commentBn: "চুলকে নরম এবং পরিচালনাযোগ্য করে।",
      },
      {
        user: "Rahim Ali",
        userBn: "রহিম আলী",
        rating: 4,
        comment: "Great for dry hair.",
        commentBn: "শুষ্ক চুলের জন্য দারুণ।",
      },
    ],

    sizes: [
      {
        label: "100ml",
        labelBn: "১০০ মিলি",
        CustomerSalePrice: 350,
        CustomerSalePriceBn: "৩৫০",
        CustomerRegularPrice: 400,
        CustomerRegularPriceBn: "৪০০",
        WholeSalePrice: [
          {
            "1-50": 300,
            "51-100": 290,
            "100+": 280,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "৩০০",
            "৫১-১০০": "২৯০",
            "১০০+": "২৮০",
          },
        ],
        discount: "Save 13%",
        discountBn: "ছাড় ১৩%",
      },
      {
        label: "200ml",
        labelBn: "২০০ মিলি",
        CustomerSalePrice: 650,
        CustomerSalePriceBn: "৬৫০",
        CustomerRegularPrice: 750,
        CustomerRegularPriceBn: "৭৫০",
        WholeSalePrice: [
          {
            "1-50": 600,
            "51-100": 580,
            "100+": 560,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "৬০০",
            "৫১-১০০": "৫৮০",
            "১০০+": "৫৬০",
          },
        ],
        discount: "Save 13%",
        discountBn: "ছাড় ১৩%",
      },
    ],

    colors: [
      {
        color: "Green",
        colorBn: "সবুজ",
        colorCode: "#008000",
        images: [
          "/images/product_image.jpg",
          "/images/carousels/products/two.jpg",
        ],
      },
    ],

    image: "/images/carousels/products/two.png",
    stock: 0,
  },
  {
    id: 3,
    name: "Lafz Aloe Vera Face Wash",
    nameBn: "লাফজ অ্যালো ভেরা ফেস ওয়াশ",
    shortDes:
      "Gentle face wash with aloe vera for deep cleansing and hydration.",
    shortDesBn:
      "অ্যালো ভেরা সমৃদ্ধ নরম ফেস ওয়াশ যা গভীর পরিষ্কার এবং হাইড্রেশন দেয়।",
    description:
      "Lafz Aloe Vera Face Wash removes impurities and nourishes the skin, suitable for all skin types.",
    descriptionBn:
      "লাফজ অ্যালো ভেরা ফেস ওয়াশ অপরিষ্কার দূর করে এবং ত্বককে পুষ্টি দেয়, সব ধরনের ত্বকের জন্য উপযুক্ত।",

    brand: "Lafz",
    brandBn: "লাফজ",
    category: "Personal Care",
    categoryBn: "পার্সোনাল কেয়ার",
    subcategory: "Face Wash",
    subcategoryBn: "ফেস ওয়াশ",

    ratings: 4.9,
    ratingsBn: "রেটিং: ৪.৯",
    totalReview: 12,
    totalReviewBn: "১২টি রিভিউ",

    reviews: [
      {
        user: "Fatima Begum",
        userBn: "ফাতিমা বেগম",
        rating: 5,
        comment: "Clears acne and hydrates well.",
        commentBn: "ব্রণ দূর করে এবং ভালো হাইড্রেট করে।",
      },
    ],

    sizes: [
      {
        label: "100ml",
        labelBn: "১০০ মিলি",
        CustomerSalePrice: 300,
        CustomerSalePriceBn: "৩০০",
        CustomerRegularPrice: 350,
        CustomerRegularPriceBn: "৩৫০",
        WholeSalePrice: [
          {
            "1-50": 250,
            "51-100": 240,
            "100+": 230,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "২৫০",
            "৫১-১০০": "২৪০",
            "১০০+": "২৩০",
          },
        ],
        discount: "Save 14%",
        discountBn: "ছাড় ১৪%",
      },
    ],

    colors: [
      {
        color: "Clear",
        colorBn: "স্বচ্ছ",
        colorCode: "#FFFFFF",
        images: ["/images/carousels/products/three.jpg"],
      },
    ],

    image: "/images/carousels/products/three.png",
  },
  {
    id: 4,
    name: "Lafz Vitamin C Serum",
    nameBn: "লাফজ ভিটামিন সি সেরাম",
    shortDes: "Brightening serum with vitamin C for radiant skin.",
    shortDesBn: "ভিটামিন সি সমৃদ্ধ উজ্জ্বলকর সেরাম যা ত্বককে উজ্জ্বল করে।",
    description:
      "Lafz Vitamin C Serum helps reduce dark spots and promotes even skin tone.",
    descriptionBn:
      "লাফজ ভিটামিন সি সেরাম কালো দাগ কমায় এবং ত্বকের টোনকে সমান করে।",

    brand: "Lafz",
    brandBn: "লাফজ",
    category: "Personal Care",
    categoryBn: "পার্সোনাল কেয়ার",
    subcategory: "Serum",
    subcategoryBn: "সেরাম",

    ratings: 4.6,
    ratingsBn: "রেটিং: ৪.৬",
    totalReview: 6,
    totalReviewBn: "৬টি রিভিউ",

    reviews: [
      {
        user: "Kamal Hossain",
        userBn: "কামাল হোসেন",
        rating: 5,
        comment: "Noticeable brightening effect.",
        commentBn: "উজ্জ্বলতার প্রভাব লক্ষণীয়।",
      },
    ],

    sizes: [
      {
        label: "30ml",
        labelBn: "৩০ মিলি",
        CustomerSalePrice: 800,
        CustomerSalePriceBn: "৮০০",
        CustomerRegularPrice: 1000,
        CustomerRegularPriceBn: "১০০০",
        WholeSalePrice: [
          {
            "1-50": 750,
            "51-100": 720,
            "100+": 700,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "৭৫০",
            "৫১-১০০": "৭২০",
            "১০০+": "৭০০",
          },
        ],
        discount: "Save 20%",
        discountBn: "ছাড় ২০%",
      },
    ],

    colors: [
      {
        color: "Orange",
        colorBn: "কমলা",
        colorCode: "#FFA500",
        images: ["/images/carousels/products/four.jpg"],
      },
    ],

    image: "/images/carousels/products/one.png",
  },
  {
    id: 5,
    name: "Lafz Body Lotion",
    nameBn: "লাফজ বডি লোশন",
    shortDes: "Moisturizing body lotion for soft and supple skin.",
    shortDesBn: "ময়েশ্চারাইজিং বডি লোশন যা ত্বককে নরম এবং নমনীয় করে।",
    description:
      "Lafz Body Lotion provides long-lasting hydration and a pleasant fragrance.",
    descriptionBn: "লাফজ বডি লোশন দীর্ঘস্থায়ী হাইড্রেশন এবং সুগন্ধ দেয়।",

    brand: "Lafz",
    brandBn: "লাফজ",
    category: "Personal Care",
    categoryBn: "পার্সোনাল কেয়ার",
    subcategory: "Body Lotion",
    subcategoryBn: "বডি লোশন",

    ratings: 4.5,
    ratingsBn: "রেটিং: ৪.৫",
    totalReview: 10,
    totalReviewBn: "১০টি রিভিউ",

    reviews: [
      {
        user: "Sadia Islam",
        userBn: "সাদিয়া ইসলাম",
        rating: 4,
        comment: "Absorbs quickly and leaves skin smooth.",
        commentBn: "দ্রুত শোষিত হয় এবং ত্বককে মসৃণ করে।",
      },
    ],

    sizes: [
      {
        label: "200ml",
        labelBn: "২০০ মিলি",
        CustomerSalePrice: 500,
        CustomerSalePriceBn: "৫০০",
        CustomerRegularPrice: 600,
        CustomerRegularPriceBn: "৬০০",
        WholeSalePrice: [
          {
            "1-50": 450,
            "51-100": 430,
            "100+": 410,
          },
        ],
        WholeSalePriceBn: [
          {
            "১-৫০": "৪৫০",
            "৫১-১০০": "৪৩০",
            "১০০+": "৪১০",
          },
        ],
        discount: "Save 17%",
        discountBn: "ছাড় ১৭%",
      },
    ],

    colors: [
      {
        color: "Cream",
        colorBn: "ক্রিম",
        colorCode: "#FFFDD0",
        images: ["/images/carousels/products/five.jpg"],
      },
    ],

    image: "/images/carousels/products/two.png",
  },
];
