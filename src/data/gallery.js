// Gallery items grouped by section.
// Put real photos/videos in public/gallery/<folder>/ and list them here.
// category must match a service id: cctv, networking, repair, solar, electrical
export const gallery = [
  {
    id: "solar-10kv-battery",
    section: "Solar Panel Installation",
    category: "solar",
    title: "New 10KV Battery Capacity Solar System Installed",
    description:
      "Installed a 10KV solar power system featuring an SRNE hybrid inverter and dual Deye lithium battery modules configured in parallel for reliable backup capacity. Completed with neat conduit wiring, dedicated AC/DC protection boxes, and proper earthing for safe everyday operation.",
    media: [
      {
        type: "image",
        src: "/gallery/solar-10kv/1.jpg",
        alt: "SRNE hybrid inverter, Polychrome protection boxes, and dual Deye battery setup",
      },
      {
        type: "image",
        src: "/gallery/solar-10kv/2.jpg",
        alt: "Dual Deye lithium batteries wired in parallel with heavy-duty DC cabling",
      },
      {
        type: "image",
        src: "/gallery/solar-10kv/3.jpg",
        alt: "Completed Deye battery bank with active status indicators",
      },
    ],
  },
  {
    id: "solar-5kv-offgrid",
    section: "Solar Panel Installation",
    category: "solar",
    title: "New 5KV Solar System Installation",
    description:
      "Complete 5KV off-grid solar installation featuring rooftop solar panels, an SRNE inverter, digital AC/DC protection monitoring, and a Deye lithium battery bank. Built with neat conduit trunking and proper earthing — contact us for any off-grid solar installation.",
    media: [
      {
        type: "image",
        src: "/gallery/solar-5kv/1.jpg",
        alt: "SRNE inverter, Selhot distribution boxes, and digital protection monitor",
      },
      {
        type: "image",
        src: "/gallery/solar-5kv/2.jpg",
        alt: "Rooftop solar panel array mounted cleanly on roof",
      },
      {
        type: "image",
        src: "/gallery/solar-5kv/3.jpg",
        alt: "Solar panel array overview after rooftop installation",
      },
      {
        type: "image",
        src: "/gallery/solar-5kv/4.jpg",
        alt: "SRNE inverter with live digital voltage and load display",
      },
      {
        type: "image",
        src: "/gallery/solar-5kv/5.jpg",
        alt: "Deye lithium battery unit with active status LEDs and earthing",
      },
    ],
  },
  {
    id: "cemetco-networking-electrical",
    section: "Networking & Server Installation",
    category: "networking",
    title: "Network Servers, PCs, Switches and Electrical Wiring Installed for Cemetco Engineering [Pvt. Ltd]",
    description:
      "Completed full IT and electrical infrastructure setup for Cemetco Engineering [Pvt. Ltd], including office workstation PCs, a wall-mounted network cabinet with a TP-Link switch, and Wi-Fi router configuration. Also installed neat PVC trunking, dedicated power sockets, and structured LAN data outlets across all desks.",
    media: [
      {
        type: "image",
        src: "/gallery/cemetco-networking/1.jpg",
        alt: "Wall-mounted network cabinet with TP-Link switch and Cat6 cabling",
      },
      {
        type: "image",
        src: "/gallery/cemetco-networking/2.jpg",
        alt: "Cemetco Engineering office workstations with installed desktop PCs and monitors",
      },
      {
        type: "image",
        src: "/gallery/cemetco-networking/3.jpg",
        alt: "Network rack cabinet with Wi-Fi router and structured cable trunking",
      },
      {
        type: "image",
        src: "/gallery/cemetco-networking/4.jpg",
        alt: "Under-desk electrical power sockets, LAN port, and neat PVC trunking",
      },
      {
        type: "image",
        src: "/gallery/cemetco-networking/5.jpg",
        alt: "Installed workstation power outlets and RJ45 network faceplate",
      },
      {
        type: "image",
        src: "/gallery/cemetco-networking/6.jpg",
        alt: "Inside view of open network cabinet with TP-Link switch and power outlets",
      },
    ],
  },
  {
    id: "hp-laptop-hinge-repair",
    section: "Laptop & Desktop Repair",
    category: "repair",
    title: "HP Laptop Hinge Repair Completed",
    description:
      "Successfully restored a broken HP laptop hinge and casing back to full working condition with clean, durable structural repair. Contact us on 077 154 4166 for laptop hinge, body, keyboard, screen, and motherboard repairs.",
    media: [
      {
        type: "image",
        src: "/gallery/hp-hinge-repair/1.jpg",
        alt: "Before, during, and after HP laptop hinge repair by Kumarasinghe Technical Solution",
        fit: "contain",
      },
    ],
  },
  {
    id: "custom-pc-build-i3-14100",
    section: "Laptop & Desktop Repair",
    category: "repair",
    title: "Custom Intel Core i3-14100 Desktop PC Build Completed",
    description:
      "Custom-built desktop PC featuring an Intel Core i3-14100 processor, ASUS Prime H610M-CS DDR4 motherboard, 8GB Lexar 3200MHz RAM, and a 256GB NVMe Gen4 SSD in a Phoenix Monster casing. Assembled with a GAMDIAS BOREAS E1-210 LITE cooler, AURA 550W PSU, and clean cable management — call 077 154 4166 for custom builds.",
    media: [
      {
        type: "image",
        src: "/gallery/pc-build-i3-14100/1.jpg",
        alt: "Completed Phoenix Monster desktop PC build with RGB air cooler",
      },
      {
        type: "image",
        src: "/gallery/pc-build-i3-14100/2.jpg",
        alt: "Intel Core i3-14100, ASUS Prime H610M-CS D4, Lexar RAM, NVMe SSD, GAMDIAS PSU and cooler",
      },
      {
        type: "image",
        src: "/gallery/pc-build-i3-14100/3.jpg",
        alt: "Close-up of branded desktop PC components ready for assembly",
      },
    ],
  },
  {
    id: "pc-build-i3-14100-video",
    section: "Laptop & Desktop Repair",
    category: "repair",
    title: "Powerful Intel Core i3-14100 Desktop PC Build – Video",
    description:
      "Built with an Intel Core i3-14100 processor, ASUS Prime H610M-CS DDR4 motherboard, 256GB NVMe Gen4 SSD, 8GB Lexar 3200MHz RAM, and GAMDIAS BOREAS E1-210 LITE cooler inside a Phoenix Monster casing. Powered by a GAMDIAS AURA 550W PSU with clean cable management and full warranty — call 077 154 4166 to build your PC.",
    media: [
      {
        type: "video",
        src: "/Intel Core i3-14100 Desktop.mp4",
        alt: "Custom Intel Core i3-14100 desktop PC build video",
      },
    ],
  },
  {
    id: "asus-no-power-repair",
    section: "Laptop & Desktop Repair",
    category: "repair",
    title: "ASUS SonicMaster Core i7 – No Power Issue Repaired",
    description:
      "Diagnosed and repaired a no-power issue on an ASUS SonicMaster Core i7 laptop through professional motherboard and chip-level troubleshooting, restoring it to full working order. Call 077 154 4166 for laptop and desktop repairs.",
    media: [
      {
        type: "video",
        src: "/icore.mp4",
        alt: "ASUS SonicMaster Core i7 laptop no-power repair video",
      },
    ],
  },
  {
    id: "dell-laptop-hinge-repair",
    section: "Laptop & Desktop Repair",
    category: "repair",
    title: "Dell Laptop Hinge Repair Completed",
    description:
      "Professionally repaired a broken and misaligned Dell laptop hinge, restoring smooth screen movement and solid casing strength. Contact us on 077 154 4166 for reliable laptop hinge, body, screen, and hardware repairs.",
    media: [
      {
        type: "image",
        src: "/gallery/dell-hinge-repair/1.jpg",
        alt: "Before and after Dell laptop hinge repair by Kumarasinghe Technical Solution",
        fit: "contain",
      },
    ],
  },
  {
    id: "cemetco-yard-cctv-power",
    section: "CCTV Installation & Maintenance",
    category: "cctv",
    title: "CCTV System & Power Supply Upgrade at Cemetco Engineering Construction Yard",
    description:
      "Completed power supply troubleshooting, safe reinstallation, and a new high-definition Hikvision & Dahua CCTV camera system at Cemetco Engineering Pvt Ltd’s Construction Yard. Designed for uninterrupted site operations and 24/7 surveillance — call 077 154 4166 for industrial security and electrical support.",
    media: [
      {
        type: "image",
        src: "/gallery/cemetco-yard-cctv-power/1.jpg",
        alt: "Cemetco Engineering Construction Yard CCTV camera installation and power supply upgrade",
        fit: "contain",
      },
    ],
  },
  {
    id: "electrical-installation-work",
    section: "Electrical Installation & Maintenance",
    category: "electrical",
    title: "Electrical Installation & Maintenance Completed",
    description:
      "Completed safe and tidy electrical wiring, distribution board setup, and circuit testing for dependable residential and commercial power. Call 077 154 4166 for electrical installation, upgrades, and fault-finding services.",
    media: [
      // Put Electrical installation video at: public/gallery/electrical-installation/video.mp4
      {
        type: "video",
        src: "/gallery/electrical-installation/video.mp4",
        alt: "Electrical installation and maintenance project video",
      },
    ],
  },
];
