export const blogArticles = [
  {
    slug: 'how-to-choose-cctv-camera-sri-lanka',
    title: 'How to Choose the Right CCTV Camera for Your Home or Business in Sri Lanka',
    excerpt: 'A practical guide to selecting the best CCTV camera for the Sri Lankan climate, covering IP vs Analog, resolution, and night vision.',
    category: 'cctv',
    date: 'October 24, 2026',
    readingTime: '6 min read',
    featured: true,
    image: '/images/blog/cctv-guide.jpg',
    localContext: 'In Sri Lanka, power fluctuations and lightning strikes are common. We highly recommend installing surge protectors and UPS systems alongside your CCTV setup to prevent hardware damage during thunderstorms.',
    content: `
      <h2>Understanding Your Needs</h2>
      <p>Before buying a CCTV camera in Sri Lanka, you must understand what you are trying to achieve. Are you monitoring a small retail shop, a large warehouse, or a residential home? The scale of your property determines the number of cameras and the type of lenses required.</p>
      
      <h2>IP vs. Analog Cameras</h2>
      <p>Analog cameras are affordable and use traditional coaxial cables. IP cameras use your network to transmit high-definition video and offer advanced features like motion detection alerts on your phone. For most modern businesses, IP is the future-proof choice.</p>
      
      <h3>Resolution Matters</h3>
      <p>A 2MP camera is standard for basic surveillance, but a 5MP or 4K camera is necessary if you need to identify faces or license plates clearly. Remember that higher resolution requires more storage space on your NVR.</p>

      <h2>Night Vision and Weather Resistance</h2>
      <p>If you are installing cameras outdoors in Sri Lanka, ensure they have an IP67 weatherproof rating. This protects them from heavy monsoon rains. Furthermore, look for cameras with strong IR (Infrared) LEDs for clear night vision.</p>
    `
  },
  {
    slug: 'ip-cctv-vs-analog-cctv',
    title: 'IP CCTV vs Analog CCTV: Which Is Better for Your Business?',
    excerpt: 'Compare the pros and cons of IP and Analog surveillance systems to make an informed decision for your office or factory.',
    category: 'cctv',
    date: 'October 20, 2026',
    readingTime: '5 min read',
    featured: false,
    image: '/images/blog/ip-vs-analog.jpg',
    localContext: 'Many existing businesses in Colombo already have analog cabling installed. In these cases, we often recommend "Hybrid DVRs" which allow you to keep your old cameras while upgrading to IP cameras gradually.',
    content: `
      <h2>The Core Difference</h2>
      <p>Analog cameras send video over coaxial cables, similar to traditional TV. IP cameras convert video into data and send it over your network (CAT6 cables or Wi-Fi).</p>
      
      <h2>Why Choose IP?</h2>
      <ul>
        <li>Higher resolution (up to 4K and beyond).</li>
        <li>Remote viewing is built-in.</li>
        <li>Easier to install if you already have structured network cabling.</li>
      </ul>

      <h2>Why Choose Analog?</h2>
      <ul>
        <li>Lower initial hardware cost.</li>
        <li>Great for areas where network infrastructure is difficult to run.</li>
        <li>Simple to set up and maintain.</li>
      </ul>
    `
  },
  {
    slug: 'planning-office-network-infrastructure',
    title: 'How to Plan a Reliable Network Infrastructure for Your Office',
    excerpt: 'A step-by-step guide to designing a secure, fast, and scalable network for your business, from cabling to Wi-Fi access points.',
    category: 'networking',
    date: 'October 15, 2026',
    readingTime: '7 min read',
    featured: false,
    image: '/images/blog/network-planning.jpg',
    localContext: 'In Sri Lanka, ISPs often provide routers that are not powerful enough for a full office. We strongly recommend using dedicated enterprise-grade routers (like Omada or Ruijie) and using the ISP router only as a modem.',
    content: `
      <h2>1. The Foundation: Structured Cabling</h2>
      <p>Wi-Fi is convenient, but a reliable office network is built on wired connections. Every desk should have at least two CAT6 Ethernet ports. This ensures desktop computers, printers, and CCTV cameras have stable, high-speed connections.</p>
      
      <h2>2. Choosing the Right Switch</h2>
      <p>A network switch connects all your devices together. For an office, you need a "Managed Switch" (like TP-Link Omada). This allows you to create VLANs, prioritizing important traffic (like VoIP calls) over casual web browsing.</p>

      <h2>3. Enterprise Wi-Fi Deployment</h2>
      <p>Do not use standard home routers for an office. You need "Access Points" (APs) mounted on the ceiling. These APs connect back to your switch and provide seamless roaming. As you walk from one room to another, your phone will switch to the strongest AP without dropping the connection.</p>

      <h3>4. Network Security</h3>
      <p>Separate your guest Wi-Fi from your main network. This ensures visitors cannot access your internal servers or CCTV cameras. Always set up a hardware firewall or use the advanced firewall features built into your enterprise router.</p>
    `
  },
  {
    slug: 'benefits-of-access-control-systems',
    title: 'Why Your Business Needs an Access Control System',
    excerpt: 'Move beyond traditional keys. Learn how biometric and RFID access control systems improve security and employee management.',
    category: 'access-control',
    date: 'October 10, 2026',
    readingTime: '4 min read',
    featured: false,
    image: '/images/blog/access-control.jpg',
    localContext: 'The new Personal Data Protection Act in Sri Lanka requires businesses to handle biometric data (like fingerprints) securely. Ensure your access control system stores data locally or encrypts it before sending it to the cloud.',
    content: `
      <h2>The Problem with Traditional Keys</h2>
      <p>Physical keys are easily lost, copied, or stolen. If an employee leaves the company, you have to change the locks or risk unauthorized access. Access control systems solve this problem instantly.</p>
      
      <h2>RFID Cards vs. Biometrics</h2>
      <p><strong>RFID Cards:</strong> Employees tap a card to unlock a door. This is affordable and easy to manage. If a card is lost, you simply deactivate it in the software.</p>
      <p><strong>Biometric (Fingerprint/Face):</strong> The door unlocks only for authorized individuals. This is the highest level of security and is ideal for server rooms or cash handling areas.</p>

      <h2>Time and Attendance Integration</h2>
      <p>Modern access control systems double as time-attendance machines. When an employee scans their card or fingerprint to enter the building, the system logs their time. This eliminates manual timesheets and reduces HR errors.</p>
    `
  },
  {
    slug: 'how-to-plan-hotel-wifi-coverage',
    title: 'How to Plan Hotel Wi-Fi Coverage for Guests',
    excerpt: 'Guest expectations are high. Learn the technical requirements for providing fast, secure, and reliable Wi-Fi in hotels and resorts.',
    category: 'hotel-tech',
    date: 'October 5, 2026',
    readingTime: '6 min read',
    featured: false,
    image: '/images/blog/hotel-wifi.jpg',
    localContext: 'Many hotels in Sri Lanka have thick concrete walls that block Wi-Fi signals. We highly recommend using in-room wall-plate access points to guarantee strong signal in every room, rather than relying on hallway access points.',
    content: `
      <h2>The Expectation of Free Wi-Fi</h2>
      <p>For modern travelers, fast Wi-Fi is as essential as running water. If a guest checks into a hotel and the Wi-Fi doesn't work, it immediately ruins their experience, leading to bad reviews on Booking.com and Google.</p>
      
      <h2>Why Home Routers Fail in Hotels</h2>
      <p>A standard home router cannot handle 50+ devices connecting at once. Hotels need "Controller-Based" Wi-Fi systems. This means multiple access points across the building communicating with a central controller.</p>

      <h3>1. Coverage Planning</h3>
      <p>We conduct a "Site Survey" to measure wall thickness and interference. In hotels, we usually install one wall-plate AP per room to ensure full signal strength.</p>

      <h3>2. Guest Network Isolation</h3>
      <p>Security is critical. The guest Wi-Fi must be completely isolated from the hotel's internal network (PMS, POS, and CCTV). This ensures a guest cannot accidentally (or maliciously) access hotel management systems.</p>

      <h3>3. The Captive Portal</h3>
      <p>This is the login page guests see when they connect. It can be branded with the hotel's logo and can require a room number and surname to log in, adding a layer of security.</p>
    `
  },
  {
    slug: 'structured-cabling-guide',
    title: 'Why Structured Cabling is the Backbone of Your IT Infrastructure',
    excerpt: 'Messy cables cause downtime. Learn why investing in proper structured cabling saves money and improves network performance.',
    category: 'networking',
    date: 'September 28, 2026',
    readingTime: '5 min read',
    featured: false,
    image: '/images/blog/cabling.jpg',
    localContext: 'When renovating an office in Sri Lanka, do not let electricians run network cables alongside power cables. This causes electromagnetic interference. Always use dedicated network conduits for CAT6 cable.',
    content: `
      <h2>What is Structured Cabling?</h2>
      <p>Structured cabling is an organized approach to wiring an office. Instead of running cables directly from a computer to a switch (often creating a spaghetti mess), all cables run to a central "Patch Panel" in a server rack.</p>
      
      <h2>The Benefits</h2>
      <ul>
        <li><strong>Easier Troubleshooting:</strong> If a connection drops, you can test the line from the patch panel without crawling under desks.</li>
        <li><strong>Scalability:</strong> If you add a new desk, you just patch a new port on the panel.</li>
        <li><strong>Clean Aesthetics:</strong> A well-organized server rack looks professional and keeps equipment cool.</li>
      </ul>

      <h2>Standards Matter</h2>
      <p>Always use CAT6 or CAT6A cables. They support speeds up to 10 Gbps and are much better shielded than older CAT5e cables. Ensure your contractor tests every single cable with a Fluke tester and provides a certification report.</p>
    `
  },

  {
    slug: 'cctv-repair-maintenance-sri-lanka',
    title: 'CCTV Camera Repair & Maintenance Services Near You',
    excerpt: 'Is your CCTV camera showing a black screen or going offline? Learn the most common CCTV faults and how NETCOM can fix them fast.',
    category: 'cctv',
    date: 'October 30, 2026',
    readingTime: '4 min read',
    featured: false,
    image: '/images/blog/cctv-repair.jpg',
    localContext: 'If your CCTV system stopped working after a recent thunderstorm or power outage in Sri Lanka, a blown power supply or surge damage to the DVR is the most likely cause.',
    content: `
      <h2>Common CCTV Problems We Fix</h2>
      <p>If you are searching for "CCTV repair near me", you likely have one of these issues:</p>
      <ul>
        <li><strong>Black Screen:</strong> The camera is receiving power but not transmitting video.</li>
        <li><strong>Camera Offline:</strong> The NVR or DVR has lost connection to the camera.</li>
        <li><strong>Hard Drive Failure:</strong> Your system is no longer recording footage.</li>
        <li><strong>Blurry Image:</strong> The lens is out of focus or damaged.</li>
      </ul>

      <h2>Why Choose NETCOM for Repairs?</h2>
      <p>We provide fast, on-site CCTV repair services across Sri Lanka. Our technicians carry replacement parts for top brands like Hikvision and Dahua, meaning we can often fix your system on the same day.</p>
      
      <h3>Don't wait for a security breach</h3>
      <p>A non-working CCTV system is a liability. Contact us today for a quick diagnosis and repair.</p>
    `
  }
]