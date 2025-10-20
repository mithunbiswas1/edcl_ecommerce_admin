export const productData = [
  {
    id: 1,
    name: "Lafz Apple Cider Vinegar Shampoo",
    nameBn: "লাফজ অ্যাপল সাইডার ভিনেগার শ্যাম্পু",

    shortDes: "Nourishing shampoo",
    shortDesBn: "অ্যাপল সাইডার ",

    description: "Lafz Apple Cider Vinegar Shampoo gently cleanses your scalp",
    descriptionBn: "লাফজ অ্যাপল সাইডার ভিনেগার শ্যাম্পু মাথার ত্বককে নরমভাবে।",

    brand: "Lafz",
    brandBn: "লাফজ",

    category: "Personal Care",
    categoryBn: "পার্সোনাল কেয়ার",

    subcategory: "Shampoo",
    subcategoryBn: "শ্যাম্পু",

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
      },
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
    ],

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
    ],

    // 👇 Default image (first render)
    image: "/images/carousels/products/one.png",
  },
];
