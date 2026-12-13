/**
 * Local Database Management for Invoicing App
 * Uses localStorage for fast, 100% offline, persistent storage
 */
const DB = {
  ACTIVE_PROFILE_KEY: 'mjc_active_profile',
  _lastCrvByProfile: {},
  KEYS: {
    PRODUCTS: 'mjc_products',
    CATEGORIES: 'mjc_categories',
    UNITS: 'mjc_units',
    CUSTOMERS: 'mjc_customers',
    INVOICES: 'mjc_invoices',
    SETTINGS: 'mjc_settings'
  },

  getActiveProfile: function() {
    const p = localStorage.getItem(this.ACTIVE_PROFILE_KEY);
    return (p === 'p2') ? 'p2' : 'p1';
  },

  getKeysForProfile: function(profileId) {
    if (profileId === 'p2') {
      return {
        PRODUCTS: 'mjc_p2_products',
        CATEGORIES: 'mjc_p2_categories',
        UNITS: 'mjc_p2_units',
        CUSTOMERS: 'mjc_p2_customers',
        INVOICES: 'mjc_p2_invoices',
        SETTINGS: 'mjc_p2_settings'
      };
    }
    return {
      PRODUCTS: 'mjc_products',
      CATEGORIES: 'mjc_categories',
      UNITS: 'mjc_units',
      CUSTOMERS: 'mjc_customers',
      INVOICES: 'mjc_invoices',
      SETTINGS: 'mjc_settings'
    };
  },

  applyActiveProfileKeys: function() {
    this.KEYS = this.getKeysForProfile(this.getActiveProfile());
  },

  setActiveProfile: function(profileId) {
    const target = (profileId === 'p2') ? 'p2' : 'p1';
    localStorage.setItem(this.ACTIVE_PROFILE_KEY, target);
    this.applyActiveProfileKeys();
    this.init();
    return target;
  },

  getDefaultSettingsForProfile: function(profileId) {
    if (profileId === 'p2') {
      return {
        companyNameAr: 'مؤسسة سعد جمعان مبروك الغامدي للتجارة',
        companyNameEn: 'Saad Jumaan Mabrook Al-Ghamdi Est.',
        activityAr: 'تجارة عامة',
        activityEn: 'General Trading',
        addressAr: 'وادي زمزم، الرياض ١٤٧٢٤، المملكة العربية السعودية',
        addressEn: 'Wadi Zamzam, Riyadh 14724, KSA',
        buildingAr: 'حي وادي زمزم - الرياض',
        buildingEn: 'Wadi Zamzam - Riyadh',
        postalAr: 'رمز بريدي ١٤٧٢٤ - الرياض - المملكة العربية السعودية',
        postalEn: '14724',
        phonesAr: '050 000 0000',
        phonesEn: '050 000 0000',
        email: 'info@company2.com',
        taxNumber: '311140931200003',
        crNumber: '1010769331',
        branch: 'فرع 1 - 001',
        costCenter: 'م.تكلفة 1 - 001',
        warehouse: 'مستودع 1 - 01',
        salesRep: '10-المدير',
        preparedBy: 'المدير',
        currency: 'SR ريال',
        currencySubunit: 'هللة',
        exchangeRate: 1,
        defaultVatRate: 15,
        nextQuotationNumber: 1,
        nextInvoiceNumber: 1,
        nextReceiptNumber: '20261212000001',
        showZatcaQr: true,
        qrType: 'zatca',
        websiteUrl: 'https://www.company2.com',
        logoUrl: 'assets/logo.svg',
        notes: '',
        activeTemplate: 'b2b'
      };
    }
    return {
      companyNameAr: 'شركة الشيخ للتجارة (للبلاستيك و مواد النظافة)',
      companyNameEn: 'AL Sheikh Trading ( Plastic Cleaning material)',
      activityAr: 'خردوات والقرطاسية وأدوات التجميل بالجملة',
      activityEn: 'Sundries, Stationery & Cosmetics Wholesale',
      addressAr: 'المقر الرئيسي : الرياض فرع المكتب : حي السامر جدة',
      addressEn: 'Head Office Riadh,Branch Office, District, Al Samer Jeddah.',
      buildingAr: 'حي المحجر - رقم المبنى ٨٢٠٥ - رقم إضافي ٣٧٣١',
      buildingEn: 'Mahjar - Building No: 8205 - Secondary No: 3731',
      postalAr: 'رمز بريدي ٢٢٤٢١ - جدة - المملكة العربية السعودية',
      postalEn: 'Postal Code 22421 - Jeddah - K.S.A',
      phonesAr: '012 608 6220 / ',
      phonesEn: '012 608 6220 / ',
      email: 'info@alsheikhtrading.com',
      taxNumber: '30207084580003',
      crNumber: '4030294347',
      branch: 'فرع 1 - 001',
      costCenter: 'م.تكلفة 1 - 001',
      warehouse: 'مستودع 1 - 01',
      salesRep: '10-المدير',
      preparedBy: 'المدير',
      currency: 'SR ريال',
      currencySubunit: 'هللة',
      exchangeRate: 1,
      defaultVatRate: 15,
      nextQuotationNumber: 64,
      nextInvoiceNumber: 3497,
      nextReceiptNumber: '20261212000001',
      showZatcaQr: true,
      qrType: 'zatca',
      websiteUrl: 'https://www.alsheikhtrading.com',
      logoUrl: 'assets/alsheikh_logo.svg',
      notes: '',
      bank1Name: 'SNB',
      bank1Account: 'شركة الشيخ للتجارة',
      bank1Iban: 'SA0510000011500000186902',
      bank2Name: 'Al Rajhi Bank',
      bank2Account: 'شركة الشيخ للتجارة',
      bank2Iban: 'SA0880000 471608010461457',
      activeTemplate: 'zain'
    };
  },

  getProfileSettings: function(profileId) {
    const keys = this.getKeysForProfile(profileId);
    const s = localStorage.getItem(keys.SETTINGS);
    const parsed = s ? JSON.parse(s) : {};
    return Object.assign({}, this.getDefaultSettingsForProfile(profileId), parsed);
  },

  init: function() {
    this.applyActiveProfileKeys();
    const profile = this.getActiveProfile();
    if (!localStorage.getItem(this.KEYS.SETTINGS)) {
      this.seedDefaultData(profile);
    }
    // Auto-correct known 14-digit TRN typo (31114093100003 -> 311140931200003) on both profiles
    try {
      ['p1', 'p2'].forEach(pid => {
        const k = this.getKeysForProfile(pid);
        const raw = localStorage.getItem(k.SETTINGS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && String(parsed.taxNumber || '').trim() === '31114093100003') {
            parsed.taxNumber = '311140931200003';
            localStorage.setItem(k.SETTINGS, JSON.stringify(parsed));
          }
        }
      });
    } catch (e) {}
    if (profile === 'p1' && localStorage.getItem(this.KEYS.SETTINGS)) {
      // One-time migration: switch legacy 'website' QR mode to Saudi ZATCA TLV QR mode
      try {
        if (!localStorage.getItem('mjc_zatca_qr_fix_v1')) {
          const s = this.getSettings();
          if (!s.qrType || s.qrType === 'website') {
            s.qrType = 'zatca';
            s.showZatcaQr = true;
            this.saveSettings(s);
          }
          localStorage.setItem('mjc_zatca_qr_fix_v1', '1');
        }
      } catch (e) {}
      // Ensure invoice 003496 is loaded in existing data
      try {
        const invs = this.getInvoices();
        if (!invs.some(i => i.number === '003496' || i.id === 'inv_003496')) {
          invs.unshift(this.getInvoice003496());
          localStorage.setItem(this.KEYS.INVOICES, JSON.stringify(invs));
        }
        const custs = this.getCustomers();
        if (!custs.some(c => c.id === 'cust_bayraq')) {
          custs.unshift({
            id: 'cust_bayraq',
            name: 'شركة ركن بيرق التوفير',
            taxNumber: '314134423400003',
            crNumber: '',
            address: 'حي الشفاء - طريق الامير سلطان بن عبدالعزيز 45913',
            district: 'حي الشفاء',
            streetName: 'طريق الامير سلطان بن عبدالعزيز 45913',
            cityName: 'تيماء',
            destination: 'تيماء',
            countryName: 'المملكة العربية السعودية',
            phone: '',
            postalCode: '',
            representative: '',
            balance: '0.00'
          });
          localStorage.setItem(this.KEYS.CUSTOMERS, JSON.stringify(custs));
        }
      } catch (e) {}
    }
  },

  getInvoice003496: function() {
    return {
      id: 'inv_003496',
      type: 'tax_invoice',
      typeNameAr: 'فاتورة ضريبية',
      typeNameEn: 'TAX INVOICE',
      number: '003496',
      date: '2026-10-24',
      hijriDate: '1448-04-13',
      time: '19:14:27',
      orderNo: '',
      refNo: '',
      currency: 'SR ريال',
      exchangeRate: 1,
      costCenter: 'م.تكلفة 1 - 001',
      salesRep: '10-المدير',
      warehouse: 'مستودع 1 - 01',
      pageInfo: 'Page 1 of 1',
      paymentMethod: 'cash',
      customer: {
        id: 'cust_bayraq',
        name: 'شركة ركن بيرق التوفير',
        taxNumber: '314134423400003',
        crNumber: '',
        address: 'حي الشفاء - طريق الامير سلطان بن عبدالعزيز 45913',
        district: 'حي الشفاء',
        streetName: 'طريق الامير سلطان بن عبدالعزيز 45913',
        cityName: 'تيماء',
        destination: 'تيماء',
        countryName: 'المملكة العربية السعودية',
        phone: '',
        postalCode: '',
        balance: '0.00',
        representative: ''
      },
      items: [
        { sr: 1, code: '001', description: 'Clorox 1x6*3.79.liter', unit: 'Cartoon', packing: '-', quantity: 100.00, price: 65.22, net: 6522.00, vatRate: 15, vatAmount: 978.30, totalWithVat: 7500.30 },
        { sr: 2, code: '005', description: 'Dac Disinfectant Rose 1x6* 3liter', unit: 'Cartoon', packing: '-', quantity: 8.00, price: 63.48, net: 507.84, vatRate: 15, vatAmount: 76.18, totalWithVat: 584.02 },
        { sr: 3, code: '0019', description: 'Fairy Lemon 1x12* 1liter', unit: 'Cartoon', packing: '-', quantity: 50.00, price: 78.27, net: 3913.50, vatRate: 15, vatAmount: 587.03, totalWithVat: 4500.53 },
        { sr: 4, code: '0021', description: 'Fairy Lemon 1x21* 400ML', unit: 'Cartoon', packing: '-', quantity: 50.00, price: 78.27, net: 3913.50, vatRate: 15, vatAmount: 587.03, totalWithVat: 4500.53 },
        { sr: 5, code: '0024', description: 'Tode washing powder 10kg', unit: 'PC', packing: '-', quantity: 24.00, price: 56.53, net: 1356.72, vatRate: 15, vatAmount: 203.51, totalWithVat: 1560.23 },
        { sr: 6, code: '0020', description: 'Clorox Jalon 30 liter', unit: 'Jalon', packing: '-', quantity: 50.00, price: 56.33, net: 2816.50, vatRate: 15, vatAmount: 422.47, totalWithVat: 3238.98 },
        { sr: 7, code: '0016', description: 'Tide washing powder 1x6*1.5kg', unit: 'Cartoon', packing: '-', quantity: 30.00, price: 65.22, net: 1956.60, vatRate: 15, vatAmount: 293.49, totalWithVat: 2250.09 },
        { sr: 8, code: '0014', description: 'Tide washing powder 1x72*110g', unit: 'Cartoon', packing: '-', quantity: 20.00, price: 75.66, net: 1513.20, vatRate: 15, vatAmount: 226.98, totalWithVat: 1740.18 }
      ],
      totalQuantity: 332.00,
      subtotal: 22499.86,
      additions: 0.00,
      grossTotal: 22499.86,
      discountPercent: 0,
      discountAmount: 0.00,
      netTotal: 22499.86,
      vatTotal: 3374.98,
      grandTotal: 25874.84,
      tafqeet: 'فقط ، خمسة وعشرون ألف وثمانمائة وأربعة وسبعون ريال و أربعة وثمانون هللة لاغير',
      tafqeetEn: 'Only : Saudi Riyal TWENTY FIVE THOUSAND EIGHT HUNDRED SEVENTY FOUR AND EIGHTY FOUR Halalas ONLY',
      paidAmount: 25874.84,
      remainingAmount: 0.00,
      notes: '',
      status: 'paid',
      createdAt: '2026-10-24T19:14:27Z'
    };
  },

  seedDefaultData: function(profileId = null) {
    const targetProfile = profileId || this.getActiveProfile();
    const keys = this.getKeysForProfile(targetProfile);
    const defaultSettings = this.getDefaultSettingsForProfile(targetProfile);

    const defaultCategories = [
      { id: 'cat_1', name: 'منظفات', nameEn: 'Cleaning Materials' },
      { id: 'cat_2', name: 'مواد غذائية', nameEn: 'Foodstuffs' },
      { id: 'cat_3', name: 'بلاستيك', nameEn: 'Plastic' },
      { id: 'cat_4', name: 'عام', nameEn: 'General' }
    ];

    const defaultUnits = [
      'كرتون', 'حبة', 'جالون', 'طرد', 'درزن', 'كيلو', 'لتر', 'علبة', 'PAK', 'DOZ'
    ];

    const defaultProducts = [
      {
        id: 'prod_101',
        code: '1010101681',
        name: 'GLOVES COTTON TAIWAN - WHITE',
        nameAr: 'جوانتي ابيض تايواني',
        category: 'عام',
        unit: 'PAK',
        packing: '1X48X10',
        price: 5.00,
        vatRate: 15,
        stock: 1000,
        notes: ''
      },
      {
        id: 'prod_102',
        code: '1006542',
        name: 'SHALIS SPRAY 50 ML - WOMEN',
        nameAr: 'شاليسنسائى 50 مل',
        category: 'عام',
        unit: 'DOZ',
        packing: '1X6X8',
        price: 298.00,
        vatRate: 15,
        stock: 500,
        notes: ''
      },
      {
        id: 'prod_96',
        code: '96',
        name: 'كلوركس وسط ابو 1* 18*950مل',
        nameEn: 'Clorox (1x18)',
        category: 'منظفات',
        unit: 'كرتون',
        packing: '1X18',
        price: 84.00,
        vatRate: 15,
        stock: 500,
        notes: ''
      },
      {
        id: 'prod_95',
        code: '95',
        name: 'كلوركس 1* 1.8*8جوالين',
        nameEn: 'Clorox (8x1.89)',
        category: 'منظفات',
        unit: 'كرتون',
        packing: '1X8',
        price: 65.00,
        vatRate: 15,
        stock: 450,
        notes: ''
      }
    ];

    const defaultCustomers = [
      {
        id: 'cust_bayraq',
        name: 'شركة ركن بيرق التوفير',
        taxNumber: '314134423400003',
        crNumber: '',
        address: 'حي الشفاء - طريق الامير سلطان بن عبدالعزيز 45913',
        district: 'حي الشفاء',
        streetName: 'طريق الامير سلطان بن عبدالعزيز 45913',
        cityName: 'تيماء',
        destination: 'تيماء',
        countryName: 'المملكة العربية السعودية',
        phone: '',
        postalCode: '',
        representative: '',
        balance: '0.00'
      },
      {
        id: 'cust_1',
        name: 'سونو',
        nameEn: 'SONU',
        taxNumber: 'لايوجد',
        crNumber: '',
        address: 'جدة - شارع المحجر',
        district: 'المحجر',
        cityName: 'جدة',
        countryName: 'المملكة العربية السعودية',
        phone: '0558863822',
        destination: 'محلي',
        representative: 'SONU',
        balance: '0.00'
      },
      {
        id: 'cust_2',
        name: 'شركة معيار جده للتجارة',
        nameEn: 'Mayar Jeddah Trading Co',
        taxNumber: '311193748100003',
        crNumber: '4030142891',
        address: 'حي المحجر، جده',
        district: 'المحجر',
        cityName: 'جدة',
        countryName: 'المملكة العربية السعودية',
        phone: '+966-240742691370',
        destination: 'محلي',
        representative: '',
        balance: '48,710.780'
      }
    ];

    const invoice003496 = {
      id: 'inv_003496',
      type: 'tax_invoice',
      typeNameAr: 'فاتورة ضريبية',
      typeNameEn: 'TAX INVOICE',
      number: '003496',
      date: '2026-10-24',
      hijriDate: '1448-04-13',
      time: '19:14:27',
      orderNo: '',
      refNo: '',
      currency: 'SR ريال',
      exchangeRate: 1,
      costCenter: 'م.تكلفة 1 - 001',
      salesRep: '10-المدير',
      warehouse: 'مستودع 1 - 01',
      pageInfo: 'Page 1 of 1',
      paymentMethod: 'cash',
      customer: {
        id: 'cust_bayraq',
        name: 'شركة ركن بيرق التوفير',
        taxNumber: '314134423400003',
        crNumber: '',
        address: 'حي الشفاء - طريق الامير سلطان بن عبدالعزيز 45913',
        district: 'حي الشفاء',
        streetName: 'طريق الامير سلطان بن عبدالعزيز 45913',
        cityName: 'تيماء',
        destination: 'تيماء',
        countryName: 'المملكة العربية السعودية',
        phone: '',
        postalCode: '',
        balance: '0.00',
        representative: ''
      },
      items: [
        {
          sr: 1,
          code: '001',
          description: 'Clorox 1x6*3.79.liter',
          unit: 'Cartoon',
          packing: '-',
          quantity: 100.00,
          price: 65.22,
          net: 6522.00,
          vatRate: 15,
          vatAmount: 978.30,
          totalWithVat: 7500.30
        },
        {
          sr: 2,
          code: '005',
          description: 'Dac Disinfectant Rose 1x6* 3liter',
          unit: 'Cartoon',
          packing: '-',
          quantity: 8.00,
          price: 63.48,
          net: 507.84,
          vatRate: 15,
          vatAmount: 76.18,
          totalWithVat: 584.02
        },
        {
          sr: 3,
          code: '0019',
          description: 'Fairy Lemon 1x12* 1liter',
          unit: 'Cartoon',
          packing: '-',
          quantity: 50.00,
          price: 78.27,
          net: 3913.50,
          vatRate: 15,
          vatAmount: 587.03,
          totalWithVat: 4500.53
        },
        {
          sr: 4,
          code: '0021',
          description: 'Fairy Lemon 1x21* 400ML',
          unit: 'Cartoon',
          packing: '-',
          quantity: 50.00,
          price: 78.27,
          net: 3913.50,
          vatRate: 15,
          vatAmount: 587.03,
          totalWithVat: 4500.53
        },
        {
          sr: 5,
          code: '0024',
          description: 'Tode washing powder 10kg',
          unit: 'PC',
          packing: '-',
          quantity: 24.00,
          price: 56.53,
          net: 1356.72,
          vatRate: 15,
          vatAmount: 203.51,
          totalWithVat: 1560.23
        },
        {
          sr: 6,
          code: '0020',
          description: 'Clorox Jalon 30 liter',
          unit: 'Jalon',
          packing: '-',
          quantity: 50.00,
          price: 56.33,
          net: 2816.50,
          vatRate: 15,
          vatAmount: 422.47,
          totalWithVat: 3238.98
        },
        {
          sr: 7,
          code: '0016',
          description: 'Tide washing powder 1x6*1.5kg',
          unit: 'Cartoon',
          packing: '-',
          quantity: 30.00,
          price: 65.22,
          net: 1956.60,
          vatRate: 15,
          vatAmount: 293.49,
          totalWithVat: 2250.09
        },
        {
          sr: 8,
          code: '0014',
          description: 'Tide washing powder 1x72*110g',
          unit: 'Cartoon',
          packing: '-',
          quantity: 20.00,
          price: 75.66,
          net: 1513.20,
          vatRate: 15,
          vatAmount: 226.98,
          totalWithVat: 1740.18
        }
      ],
      totalQuantity: 332.00,
      subtotal: 22499.86,
      additions: 0.00,
      grossTotal: 22499.86,
      discountPercent: 0,
      discountAmount: 0.00,
      netTotal: 22499.86,
      vatTotal: 3374.98,
      grandTotal: 25874.84,
      tafqeet: 'فقط ، خمسة وعشرون ألف وثمانمائة وأربعة وسبعون ريال و أربعة وثمانون هللة لاغير',
      tafqeetEn: 'Only : Saudi Riyal TWENTY FIVE THOUSAND EIGHT HUNDRED SEVENTY FOUR AND EIGHTY FOUR Halalas ONLY',
      paidAmount: 25874.84,
      remainingAmount: 0.00,
      notes: '',
      status: 'paid',
      createdAt: '2026-10-24T19:14:27Z'
    };

    const sampleInvoice = {
      id: 'inv_135744',
      type: 'simplified_tax_invoice',
      typeNameAr: 'فاتورة ضريبية مبسطة',
      typeNameEn: 'Simplified Tax Invoice',
      number: '135744',
      date: '2026-09-08',
      hijriDate: '1448-03-25',
      time: '10:15:20',
      orderNo: '',
      refNo: '',
      currency: 'SR ريال',
      exchangeRate: 1,
      costCenter: 'م.تكلفة 1 - 001',
      salesRep: '10-المدير',
      warehouse: 'مستودع 1 - 01',
      pageInfo: 'Page 1 of 1',
      paymentMethod: 'cash',
      customer: {
        id: 'cust_1',
        name: 'سونو / SONU',
        taxNumber: 'لايوجد',
        crNumber: '',
        address: 'جدة - شارع المحجر',
        district: 'المحجر',
        cityName: 'جدة',
        countryName: 'المملكة العربية السعودية',
        phone: '0558863822',
        destination: 'محلي',
        representative: 'SONU',
        balance: '0.00',
        competitors: ''
      },
      items: [
        {
          sr: 1,
          code: '1010101681',
          description: 'GLOVES COTTON TAIWAN - WHITE / جوانتي ابيض تايواني',
          unit: 'PAK',
          packing: '1X48X10',
          quantity: 2.00,
          price: 5.00,
          net: 10.00,
          vatRate: 15,
          vatAmount: 1.50,
          totalWithVat: 11.50
        },
        {
          sr: 2,
          code: '1006542',
          description: 'SHALIS SPRAY 50 ML - WOMEN / شاليسنسائى 50 مل',
          unit: 'DOZ',
          packing: '1X6X8',
          quantity: 0.25,
          price: 298.00,
          net: 74.50,
          vatRate: 15,
          vatAmount: 11.18,
          totalWithVat: 85.68
        }
      ],
      totalQuantity: 2.25,
      subtotal: 84.50,
      additions: 0.00,
      grossTotal: 84.50,
      discountPercent: 0,
      discountAmount: 0.00,
      netTotal: 84.50,
      vatTotal: 12.68,
      grandTotal: 97.18,
      tafqeet: 'فقط سبعة وتسعون ريال و ثمانية عشر هللة لاغير',
      paidAmount: 97.18,
      remainingAmount: 0.00,
      user: 'FARUK 18.15 qa',
      versionNo: 0,
      notes: '',
      status: 'paid',
      createdAt: '2026-09-08T10:15:20Z'
    };

    if (targetProfile === 'p2') {
      localStorage.setItem(keys.SETTINGS, JSON.stringify(defaultSettings));
      localStorage.setItem(keys.CATEGORIES, JSON.stringify(defaultCategories));
      localStorage.setItem(keys.UNITS, JSON.stringify(defaultUnits));
      localStorage.setItem(keys.PRODUCTS, JSON.stringify([]));
      localStorage.setItem(keys.CUSTOMERS, JSON.stringify([]));
      localStorage.setItem(keys.INVOICES, JSON.stringify([]));
      return;
    }

    localStorage.setItem(keys.SETTINGS, JSON.stringify(defaultSettings));
    localStorage.setItem(keys.CATEGORIES, JSON.stringify(defaultCategories));
    localStorage.setItem(keys.UNITS, JSON.stringify(defaultUnits));
    localStorage.setItem(keys.PRODUCTS, JSON.stringify(defaultProducts));
    localStorage.setItem(keys.CUSTOMERS, JSON.stringify(defaultCustomers));
    localStorage.setItem(keys.INVOICES, JSON.stringify([invoice003496, sampleInvoice]));
  },

  // Settings
  getSettings: function() {
    const profile = this.getActiveProfile();
    const s = localStorage.getItem(this.KEYS.SETTINGS);
    const parsed = s ? JSON.parse(s) : {};
    return Object.assign({}, this.getDefaultSettingsForProfile(profile), parsed);
  },
  saveSettings: function(settings) {
    localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
  },

  getNextReceiptVoucherNumber: function() {
    const profile = this.getActiveProfile();
    const settings = this.getSettings();
    const invoices = this.getInvoices();
    const now = new Date();
    const pad2 = n => String(n).padStart(2, '0');
    // Current 14-digit timestamp: YYYYMMDDHHmmss
    const nowDigits = `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;

    let candidate = BigInt(nowDigits);
    const min14 = 10000000000000n;
    if (candidate < min14) candidate = min14;

    // Check configured nextReceiptNumber in settings
    const sNext = String(settings.nextReceiptNumber || '').replace(/\D/g, '');
    if (sNext.length >= 14) {
      const sBig = BigInt(sNext);
      if (sBig > candidate) candidate = sBig;
    }

    // Check all existing receipt_voucher records in DB so there is never a collision
    invoices.forEach(inv => {
      if (inv.type === 'receipt_voucher') {
        const clean = String(inv.number || '').replace(/^CRV-/i, '').replace(/\D/g, '');
        if (clean.length >= 14) {
          const nBig = BigInt(clean);
          if (nBig >= candidate) candidate = nBig + 1n;
        }
      }
    });

    // Ensure every new generation changes even if called repeatedly before saving
    const lastIssued = this._lastCrvByProfile[profile];
    if (lastIssued && lastIssued >= candidate) {
      candidate = lastIssued + 1n;
    }
    this._lastCrvByProfile[profile] = candidate;

    return candidate.toString().padStart(14, '0');
  },

  getNextInvoiceNumber: function(type = 'simplified_tax_invoice') {
    if (type === 'receipt_voucher') {
      return this.getNextReceiptVoucherNumber();
    }
    const settings = this.getSettings();
    const invoices = this.getInvoices();
    if (type === 'quotation') {
      let maxNum = parseInt(settings.nextQuotationNumber, 10) || 1;
      invoices.forEach(inv => {
        if (inv.type === 'quotation') {
          const n = parseInt(inv.number, 10);
          if (!isNaN(n) && n >= maxNum) {
            maxNum = n + 1;
          }
        }
      });
      return maxNum;
    } else {
      let maxNum = parseInt(settings.nextInvoiceNumber, 10) || 1;
      invoices.forEach(inv => {
        if (inv.type !== 'quotation' && inv.type !== 'receipt_voucher') {
          const n = parseInt(inv.number, 10);
          if (!isNaN(n) && n >= maxNum) {
            maxNum = n + 1;
          }
        }
      });
      return maxNum;
    }
  },

  incrementNextNumber: function(type, currentNumber) {
    const settings = this.getSettings();
    const clean = String(currentNumber || '').replace(/^CRV-/i, '').replace(/\D/g, '');
    if (type === 'receipt_voucher') {
      if (clean.length >= 14) {
        const nextBig = BigInt(clean) + 1n;
        const curSetting = String(settings.nextReceiptNumber || '').replace(/\D/g, '');
        const curBig = (curSetting.length >= 14) ? BigInt(curSetting) : 0n;
        if (nextBig > curBig) {
          settings.nextReceiptNumber = nextBig.toString().padStart(14, '0');
          this.saveSettings(settings);
        }
      }
      return;
    }
    const numInt = parseInt(clean, 10);
    if (!isNaN(numInt)) {
      if (type === 'quotation') {
        if (numInt >= (parseInt(settings.nextQuotationNumber, 10) || 1)) {
          settings.nextQuotationNumber = numInt + 1;
        }
      } else {
        if (numInt >= (parseInt(settings.nextInvoiceNumber, 10) || 1)) {
          settings.nextInvoiceNumber = numInt + 1;
        }
      }
      this.saveSettings(settings);
    }
  },

  // Products
  getProducts: function() {
    const p = localStorage.getItem(this.KEYS.PRODUCTS);
    return p ? JSON.parse(p) : [];
  },
  saveProduct: function(product) {
    const products = this.getProducts();
    if (product.id) {
      const idx = products.findIndex(p => p.id === product.id);
      if (idx >= 0) products[idx] = product;
      else products.push(product);
    } else {
      product.id = 'prod_' + Date.now();
      products.push(product);
    }
    localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
    return product;
  },
  deleteProduct: function(id) {
    let products = this.getProducts().filter(p => p.id !== id);
    localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
  },

  // Categories
  getCategories: function() {
    const c = localStorage.getItem(this.KEYS.CATEGORIES);
    return c ? JSON.parse(c) : [];
  },
  saveCategory: function(cat) {
    const categories = this.getCategories();
    if (!cat.id) cat.id = 'cat_' + Date.now();
    const idx = categories.findIndex(c => c.id === cat.id);
    if (idx >= 0) categories[idx] = cat;
    else categories.push(cat);
    localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(categories));
    return cat;
  },
  deleteCategory: function(id) {
    const categories = this.getCategories().filter(c => c.id !== id);
    localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(categories));
  },

  // Units
  getUnits: function() {
    const u = localStorage.getItem(this.KEYS.UNITS);
    return u ? JSON.parse(u) : [];
  },
  saveUnits: function(unitsArray) {
    localStorage.setItem(this.KEYS.UNITS, JSON.stringify(unitsArray));
  },

  // Customers
  getCustomers: function() {
    const c = localStorage.getItem(this.KEYS.CUSTOMERS);
    return c ? JSON.parse(c) : [];
  },
  saveCustomer: function(cust) {
    const customers = this.getCustomers();
    if (cust.id) {
      const idx = customers.findIndex(c => c.id === cust.id);
      if (idx >= 0) customers[idx] = cust;
      else customers.push(cust);
    } else {
      cust.id = 'cust_' + Date.now();
      customers.push(cust);
    }
    localStorage.setItem(this.KEYS.CUSTOMERS, JSON.stringify(customers));
    return cust;
  },
  deleteCustomer: function(id) {
    const customers = this.getCustomers().filter(c => c.id !== id);
    localStorage.setItem(this.KEYS.CUSTOMERS, JSON.stringify(customers));
  },

  // Invoices
  getInvoices: function() {
    const inv = localStorage.getItem(this.KEYS.INVOICES);
    return inv ? JSON.parse(inv) : [];
  },
  getInvoiceById: function(id) {
    return this.getInvoices().find(i => i.id === id);
  },
  saveInvoice: function(invoice) {
    const invoices = this.getInvoices();
    if (invoice.id) {
      const idx = invoices.findIndex(i => i.id === invoice.id);
      if (idx >= 0) invoices[idx] = invoice;
      else invoices.unshift(invoice);
    } else {
      invoice.id = 'inv_' + Date.now();
      invoices.unshift(invoice);
    }
    localStorage.setItem(this.KEYS.INVOICES, JSON.stringify(invoices));
    return invoice;
  },
  deleteInvoice: function(id) {
    const invoices = this.getInvoices().filter(i => i.id !== id);
    localStorage.setItem(this.KEYS.INVOICES, JSON.stringify(invoices));
  },

  // Backup & Restore (Supports both active single-profile & full 2-profile backup)
  exportBackup: function() {
    const readProfileData = (profileId) => {
      const k = this.getKeysForProfile(profileId);
      const parseOr = (key, fb) => {
        try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fb; } catch (e) { return fb; }
      };
      return {
        settings: this.getProfileSettings(profileId),
        categories: parseOr(k.CATEGORIES, []),
        units: parseOr(k.UNITS, []),
        products: parseOr(k.PRODUCTS, []),
        customers: parseOr(k.CUSTOMERS, []),
        invoices: parseOr(k.INVOICES, [])
      };
    };
    return JSON.stringify({
      version: '2.0',
      activeProfile: this.getActiveProfile(),
      timestamp: new Date().toISOString(),
      settings: this.getSettings(),
      categories: this.getCategories(),
      units: this.getUnits(),
      products: this.getProducts(),
      customers: this.getCustomers(),
      invoices: this.getInvoices(),
      profiles: {
        p1: readProfileData('p1'),
        p2: readProfileData('p2')
      }
    }, null, 2);
  },
  importBackup: function(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      const writeProfile = (keys, pData) => {
        if (!pData) return;
        if (pData.settings) localStorage.setItem(keys.SETTINGS, JSON.stringify(pData.settings));
        if (pData.categories) localStorage.setItem(keys.CATEGORIES, JSON.stringify(pData.categories));
        if (pData.units) localStorage.setItem(keys.UNITS, JSON.stringify(pData.units));
        if (pData.products) localStorage.setItem(keys.PRODUCTS, JSON.stringify(pData.products));
        if (pData.customers) localStorage.setItem(keys.CUSTOMERS, JSON.stringify(pData.customers));
        if (pData.invoices) localStorage.setItem(keys.INVOICES, JSON.stringify(pData.invoices));
      };
      if (data.profiles) {
        if (data.profiles.p1) writeProfile(this.getKeysForProfile('p1'), data.profiles.p1);
        if (data.profiles.p2) writeProfile(this.getKeysForProfile('p2'), data.profiles.p2);
      } else {
        writeProfile(this.KEYS, data);
      }
      return true;
    } catch (e) {
      console.error('Backup import error:', e);
      return false;
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DB;
}
