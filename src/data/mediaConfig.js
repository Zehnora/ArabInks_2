/**
 * Centralized Product & Editorial Media Registry
 * --------------------------------------------
 * Keyed by SKU (or editorial slot key).
 * To configure local (/images/...) or CDN product photography,
 * replace `primaryImage` and `gallery` entries below.
 * Leaving `primaryImage: ""` renders the minimalist architectural SKU frame.
 */

export const EDITORIAL_MEDIA = {
  HERO_WORKSTATION: {
    url: 'https://images.pexels.com/photos/6893340/pexels-photo-6893340.jpeg?auto=compress&cs=tinysrgb&w=1400',
    altEn: 'Minimalist enterprise laptop and archival notebooks on an architectural white desk',
    altAr: 'حاسوب محمول مخصص للأعمال ودفاتر مكتبية على مكتب أبيض بتصميم معماري نظيف',
  },
  MANAGED_PRINT_OFFICE: {
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwVmIVM6GA2F1KVFKQNd0vy6ZToRC9PhpEfrf2uNm0iA&s=10',
    altEn: 'Corporate print output from an enterprise office laser multifunction unit',
    altAr: 'مخرجات طباعة مكتبية من طابعة ليزر متعددة الوظائف في بيئة عمل مؤسسية',
  },
};

export const MEDIA_BY_SKU = {
  // Printers
  'AI-PR-HP4003': {
    primaryImage:
      'https://id-media.apjonlinecdn.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/2/Z/2Z609A-1_T1678879713.png',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkiy46LcW2uKNn7RizLDUod2IXWQoRUDBr5M-Ld4MMeg&s=10',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWJEnS__S8UkTdDyvRdnX-FrOS1J1sZpMh5nGSpp9T5A&s=10',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKvJSUlWKSBFdQNWhLjvAO7_reJn1lsTb2JWDQjwvvgA&s=10',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZAXoj2gX0F1JLr5gXs-zmuf-2XCCiv2i4GvLto6z3pA&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4tkxzAbtXSHQZJZLJi3BDagmEhg9NtQA6-COS1BsHHg&s=10',

    ],
  },
  'AI-PR-CNG3420': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoJy4O6W_m5IQTJF0PAiZ7VpUPhSi7AHG-GnCUEQMMJQ&s=10',
    gallery: [],
  },
  'AI-PR-EP3250': {
    primaryImage: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSjaj-E_rtCbeRHH7blVtsClYsbWarni9DBf0mw3_1yAY5eh10bqFcRBL_hSDh1a4n79kvMbxlZ0MWuJdF29s-CgMuhysyJizZmTF4KOrbRddCsZCF7ouhQ5bwGDAu26mHe9GiUwh0u9P4&usqp=CAc',
    gallery: [],
  },
  'AI-PR-BRL2710': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZtgs0X66Sd_kUKd8hzAZxemAX9Z9401ee_6avL8y-kw&s=10',
    gallery: [],
  },

  // Ink & Toner Cartridges
  'AI-TN-HP151A': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnoWzv7xIM7-Av5qfb9JiPdsZvjhfiNSmjKPkeSpqs7g&s=10',
    gallery: [],
  },
  'AI-TN-HP89A': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG5kHESTckWRipj3ClcKCddbLzbXwg23PxWC8SRA2fVw&s=10',
    gallery: [],
  },
  'AI-TN-BR2420': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQdO-sXo-NsF4UtCFf5zK_NTotUNiypMTBJgKWxK5raw&s',
    gallery: [],
  },
  'AI-IK-CN41BK': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMSp3qZUgfOnes9zPFJS-uoIpuFYqyVuHIoHSqGWNFKw&s=10',
    gallery: [],
  },
  'AI-IK-EP103': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWrAhkI3K2FbNooP8KDLg03MjEG371Jo5Ejd0no0n70H3gszxH8SJvPm85&s=10',
    gallery: [],
  },
  'AI-TN-CN057H': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWZbZoLHFrSKxyRgc5ix1Y7GzyWYEaZxsKUCIxzZ8rBA&s=10',
    gallery: [],
  },

  // Laptops & Desktops
  'AI-LT-LNT14': {
    primaryImage:
      'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTAQrEOHJV4YxoFsHGpIVb82GtT80W0MGYqyhNYIVMtgC9bgXnqboHKyexqq74UJS2qBn-r9U3OySAInOeADEtZCCfYJA-IaHd909yMi1UfnrYPDnfk0tzTQx-1pqvC-mumCaR2DZf4yQ&usqp=CAc',
    gallery: [
      'https://images.pexels.com/photos/6893340/pexels-photo-6893340.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  'AI-LT-DL5440': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5s14SHWVctdXREfxZ6fgKLXEWR7g5zmuJf2XZC5OEvw&s=10',
    gallery: [],
  },
  'AI-DT-DLO7010': {
    primaryImage:
      'https://images.pexels.com/photos/5499551/pexels-photo-5499551.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/5499551/pexels-photo-5499551.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  'AI-DT-APIM24': {
    primaryImage:
      'https://images.pexels.com/photos/265129/pexels-photo-265129.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/265129/pexels-photo-265129.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },

  // Scanners
  'AI-SC-FJ8170': {
    primaryImage: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQCfPcY8hhoSS34hh7GPTudfWKNh7wvtE6YlvWLNj2EcPwKDP4MSZ8QAw-vopICjPMA5x5HOGTf_WsNDL8rzlsuliGzLhnjoo_OQMNm1YiZS6YqDjbi1c8-GoVYBIxcwSHT7fFUUA&usqp=CAc',
    gallery: [],
  },
  'AI-SC-CNDR240': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRAIT9_Ea5MG7ki0xMiWEbUxvtyY_1idePrdJEBMhLLw&s=10',
    gallery: [],
  },

  // Certified Refurbished
  'AI-RF-HPM608': {
    primaryImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl_bBYPc6n3lVyyTr_MxOigFNM7QZMfnCHZL_tMRN-aQ&s=10',
    gallery: [],
  },
  'AI-RF-LNT490': {
    primaryImage: '',
    gallery: [],
  },

  // Office Stationery & Paper
  'AI-ST-DAA4': {
    primaryImage:
      'https://images.pexels.com/photos/4038653/pexels-photo-4038653.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/4038653/pexels-photo-4038653.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  'AI-ST-BIND5': {
    primaryImage:
      'https://images.pexels.com/photos/5861185/pexels-photo-5861185.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/5861185/pexels-photo-5861185.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
};

export function getMediaForSku(sku) {
  return MEDIA_BY_SKU[sku] || { primaryImage: '', gallery: [] };
}
