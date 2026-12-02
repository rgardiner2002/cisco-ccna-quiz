/* Original CCNA practice questions; not official exam items. */
window.CCNA_TOPICS = [
  {
    "id": "fundamentals",
    "name": "Network Fundamentals",
    "weight": 20,
    "short": "Ethernet, addressing & architecture",
    "color": "#38bdf8",
    "objective": "1",
    "description": "Ethernet, addressing & architecture · 20% of the exam blueprint"
  },
  {
    "id": "access",
    "name": "Network Access",
    "weight": 20,
    "short": "VLANs, STP & wireless",
    "color": "#2dd4bf",
    "objective": "2",
    "description": "VLANs, STP & wireless · 20% of the exam blueprint"
  },
  {
    "id": "connectivity",
    "name": "IP Connectivity",
    "weight": 25,
    "short": "Routing, OSPF & FHRP",
    "color": "#60a5fa",
    "objective": "3",
    "description": "Routing, OSPF & FHRP · 25% of the exam blueprint"
  },
  {
    "id": "services",
    "name": "IP Services",
    "weight": 10,
    "short": "NAT, DHCP, QoS & management",
    "color": "#fbbf24",
    "objective": "4",
    "description": "NAT, DHCP, QoS & management · 10% of the exam blueprint"
  },
  {
    "id": "security",
    "name": "Security Fundamentals",
    "weight": 15,
    "short": "ACLs, AAA & Layer 2 protection",
    "color": "#fb7185",
    "objective": "5",
    "description": "ACLs, AAA & Layer 2 protection · 15% of the exam blueprint"
  },
  {
    "id": "automation",
    "name": "Automation and Programmability",
    "weight": 10,
    "short": "APIs, controllers & AI",
    "color": "#a78bfa",
    "objective": "6",
    "description": "APIs, controllers & AI · 10% of the exam blueprint"
  }
];
window.CCNA_QUESTIONS = [
  {
    "id": "base-0",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which device forwards packets between IP networks?",
    "options": [
      "Router",
      "Hub",
      "Repeater",
      "Layer 2 bridge"
    ],
    "correct": [
      0
    ],
    "explanation": "Routers use IP routing tables."
  },
  {
    "id": "base-1",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which field does a switch learn from incoming Ethernet frames?",
    "options": [
      "Destination MAC",
      "Source IP",
      "Destination IP",
      "Source MAC"
    ],
    "correct": [
      3
    ],
    "explanation": "The source MAC is associated with the ingress port."
  },
  {
    "id": "base-2",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "How is unknown unicast handled by a normal switch?",
    "options": [
      "Flood every VLAN",
      "Send to gateway only",
      "Flood within VLAN except ingress",
      "Drop always"
    ],
    "correct": [
      2
    ],
    "explanation": "Unknown unicast flooding is confined to its VLAN."
  },
  {
    "id": "base-3",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which transport protocol offers reliable ordered delivery?",
    "options": [
      "ARP",
      "TCP",
      "UDP",
      "ICMP"
    ],
    "correct": [
      1
    ],
    "explanation": "TCP uses sequence numbers and acknowledgements."
  },
  {
    "id": "base-4",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol resolves a local IPv4 address to a MAC?",
    "options": [
      "ARP",
      "DNS",
      "NTP",
      "DHCP"
    ],
    "correct": [
      0
    ],
    "explanation": "ARP discovers local link-layer addresses."
  },
  {
    "id": "base-5",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IPv6 prefix identifies link-local unicast?",
    "options": [
      "FC00::/7",
      "FF00::/8",
      "2000::/3",
      "FE80::/10"
    ],
    "correct": [
      3
    ],
    "explanation": "Link-local addresses use FE80::/10."
  },
  {
    "id": "base-6",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IPv6 address is loopback?",
    "options": [
      "FF02::1",
      "FE80::1",
      "::1",
      "::"
    ],
    "correct": [
      2
    ],
    "explanation": "IPv6 loopback is ::1."
  },
  {
    "id": "base-7",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IPv6 prefix identifies multicast?",
    "options": [
      "2000::/3",
      "FF00::/8",
      "FE80::/10",
      "FC00::/7"
    ],
    "correct": [
      1
    ],
    "explanation": "Multicast begins with FF."
  },
  {
    "id": "base-8",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IPv4 block is private?",
    "options": [
      "172.16.0.0/12",
      "172.32.0.0/12",
      "11.0.0.0/8",
      "192.0.2.0/24"
    ],
    "correct": [
      0
    ],
    "explanation": "RFC 1918 includes 172.16 through 172.31."
  },
  {
    "id": "base-9",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a principal benefit of single-mode fibre?",
    "options": [
      "Native PoE",
      "Lower IP overhead",
      "Collision detection",
      "Long optical reach"
    ],
    "correct": [
      3
    ],
    "explanation": "Single-mode fibre limits modal dispersion."
  },
  {
    "id": "base-10",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What does a rising CRC error counter indicate?",
    "options": [
      "DNS timeout",
      "OSPF area mismatch",
      "Expired DHCP lease",
      "Frame corruption"
    ],
    "correct": [
      3
    ],
    "explanation": "CRC errors indicate damaged frames."
  },
  {
    "id": "base-11",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which Ethernet mode avoids collisions on point-to-point links?",
    "options": [
      "Shared hub",
      "CSMA/CD half duplex",
      "Full duplex",
      "Half duplex"
    ],
    "correct": [
      2
    ],
    "explanation": "Full duplex supports simultaneous transmission and reception."
  },
  {
    "id": "base-12",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a VRF used for?",
    "options": [
      "Assign DNS names",
      "Separate routing tables",
      "Encrypt frames",
      "Combine ports"
    ],
    "correct": [
      1
    ],
    "explanation": "VRFs isolate routing instances."
  },
  {
    "id": "base-13",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What distinguishes typical containers from VMs?",
    "options": [
      "Share host kernel",
      "Require separate physical NICs",
      "Always run bare metal",
      "Cannot use virtual networks"
    ],
    "correct": [
      0
    ],
    "explanation": "Containers generally share an OS kernel."
  },
  {
    "id": "base-14",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "How are leaves connected in a conventional spine-leaf fabric?",
    "options": [
      "Only to adjacent leaves",
      "To one spine only",
      "In a ring",
      "Each leaf to every spine"
    ],
    "correct": [
      3
    ],
    "explanation": "Each leaf connects to each spine."
  },
  {
    "id": "base-15",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which device centrally manages lightweight APs?",
    "options": [
      "Hub",
      "DNS resolver",
      "WLC",
      "DHCP relay"
    ],
    "correct": [
      2
    ],
    "explanation": "Wireless LAN controllers coordinate APs."
  },
  {
    "id": "base-16",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What does PoE provide?",
    "options": [
      "Only management frames",
      "Power and data",
      "Optical signals",
      "Only power"
    ],
    "correct": [
      1
    ],
    "explanation": "PoE powers endpoints over Ethernet."
  },
  {
    "id": "base-17",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is an SSID?",
    "options": [
      "Wireless network name",
      "AP MAC address",
      "Encryption key",
      "Channel width"
    ],
    "correct": [
      0
    ],
    "explanation": "SSID identifies a wireless network."
  },
  {
    "id": "base-18",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which 2.4 GHz channels are conventionally non-overlapping at 20 MHz?",
    "options": [
      "1, 2, 3",
      "3, 6, 9",
      "5, 6, 7",
      "1, 6, 11"
    ],
    "correct": [
      3
    ],
    "explanation": "These channels are spaced apart."
  },
  {
    "id": "base-19",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a default gateway used for?",
    "options": [
      "Assign MAC addresses",
      "Synchronise clocks",
      "Reach remote IP networks",
      "Resolve domain names"
    ],
    "correct": [
      2
    ],
    "explanation": "Hosts send off-subnet traffic to their gateway."
  },
  {
    "id": "base-20",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which Linux command displays interface IP addresses?",
    "options": [
      "traceroute",
      "ip route flush",
      "ip addr",
      "dig"
    ],
    "correct": [
      2
    ],
    "explanation": "ip addr lists interface addresses."
  },
  {
    "id": "base-21",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which Windows command shows DHCP and IP configuration?",
    "options": [
      "netstat -r",
      "ipconfig /all",
      "nslookup",
      "arp -d"
    ],
    "correct": [
      1
    ],
    "explanation": "ipconfig /all displays adapter configuration."
  },
  {
    "id": "base-22",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is IPv6 anycast used for?",
    "options": [
      "Reach one of several interfaces sharing an address",
      "Broadcast to all hosts",
      "Identify loopback only",
      "Identify every multicast group"
    ],
    "correct": [
      0
    ],
    "explanation": "Routing selects one instance."
  },
  {
    "id": "base-23",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the Ethernet MAC address length?",
    "options": [
      "32 bits",
      "64 bits",
      "128 bits",
      "48 bits"
    ],
    "correct": [
      3
    ],
    "explanation": "Ethernet MAC addresses are 48 bits."
  },
  {
    "id": "base-24",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "Which OSI layer handles IP routing?",
    "options": [
      "Session",
      "Presentation",
      "Network",
      "Physical"
    ],
    "correct": [
      2
    ],
    "explanation": "Layer 3 handles IP forwarding."
  },
  {
    "id": "base-25",
    "topic": "fundamentals",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the role of an IPS?",
    "options": [
      "Synchronise NTP",
      "Detect and block malicious traffic",
      "Assign VLAN IDs",
      "Resolve MAC addresses"
    ],
    "correct": [
      1
    ],
    "explanation": "An IPS can actively block detected attacks."
  },
  {
    "id": "base-26",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol tags VLANs on Ethernet trunks?",
    "options": [
      "802.1Q",
      "802.1X",
      "802.11ac",
      "802.3af"
    ],
    "correct": [
      0
    ],
    "explanation": "802.1Q adds VLAN identification."
  },
  {
    "id": "base-27",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "On a default Cisco 802.1Q trunk which VLAN is normally untagged?",
    "options": [
      "Voice VLAN",
      "All VLANs",
      "Management VLAN always",
      "Native VLAN"
    ],
    "correct": [
      3
    ],
    "explanation": "Native VLAN traffic is normally untagged."
  },
  {
    "id": "base-28",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command sets a Cisco switchport to access mode?",
    "options": [
      "ip routing",
      "channel-group 1 mode active",
      "switchport mode access",
      "switchport trunk native vlan"
    ],
    "correct": [
      2
    ],
    "explanation": "Access mode makes the port non-trunking."
  },
  {
    "id": "base-29",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command assigns access VLAN 20?",
    "options": [
      "switchport trunk native vlan 20",
      "switchport access vlan 20",
      "vlan 20 access",
      "ip vlan 20"
    ],
    "correct": [
      1
    ],
    "explanation": "This interface command sets the access VLAN."
  },
  {
    "id": "base-30",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command displays trunk status and allowed VLANs?",
    "options": [
      "show ip ospf neighbor",
      "show interfaces trunk",
      "show ip route",
      "show arp"
    ],
    "correct": [
      1
    ],
    "explanation": "The trunk display includes VLAN information."
  },
  {
    "id": "base-31",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which STP bridge becomes root?",
    "options": [
      "Lowest bridge ID",
      "Highest bridge ID",
      "Highest port number",
      "Lowest IP address"
    ],
    "correct": [
      0
    ],
    "explanation": "Root election uses bridge ID."
  },
  {
    "id": "base-32",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What is default STP bridge priority before system ID extension?",
    "options": [
      "4096",
      "65535",
      "0",
      "32768"
    ],
    "correct": [
      3
    ],
    "explanation": "Cisco defaults to priority 32768."
  },
  {
    "id": "base-33",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which RSTP state permits learning and forwarding?",
    "options": [
      "Learning",
      "Blocking",
      "Forwarding",
      "Discarding"
    ],
    "correct": [
      2
    ],
    "explanation": "Forwarding handles user frames and learns MACs."
  },
  {
    "id": "base-34",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What is an alternate RSTP port?",
    "options": [
      "Management interface",
      "Backup path toward root",
      "Always a root bridge port",
      "Routed uplink"
    ],
    "correct": [
      1
    ],
    "explanation": "Alternate ports offer another root path."
  },
  {
    "id": "base-35",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What does PortFast do?",
    "options": [
      "Rapidly transitions an edge port to forwarding",
      "Disables STP globally",
      "Forces root election",
      "Enables LACP"
    ],
    "correct": [
      0
    ],
    "explanation": "PortFast avoids normal startup delay on edge ports."
  },
  {
    "id": "base-36",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What does BPDU Guard normally do on receiving a BPDU?",
    "options": [
      "Changes VLAN",
      "Enables routing",
      "Raises speed",
      "Err-disables protected port"
    ],
    "correct": [
      3
    ],
    "explanation": "BPDU Guard protects edge ports."
  },
  {
    "id": "base-37",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol negotiates standards-based EtherChannel?",
    "options": [
      "DTP",
      "VTP",
      "LACP",
      "PAgP"
    ],
    "correct": [
      2
    ],
    "explanation": "LACP is standards-based."
  },
  {
    "id": "base-38",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which LACP pairing forms a channel when settings match?",
    "options": [
      "Desirable and passive",
      "Active and passive",
      "Passive and passive",
      "Auto and auto"
    ],
    "correct": [
      1
    ],
    "explanation": "At least one side initiates LACP."
  },
  {
    "id": "base-39",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command verifies EtherChannel summary?",
    "options": [
      "show etherchannel summary",
      "show spanning-tree root",
      "show ip interface brief",
      "show vlan brief"
    ],
    "correct": [
      0
    ],
    "explanation": "This lists bundles and member states."
  },
  {
    "id": "base-40",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What must normally match across EtherChannel members?",
    "options": [
      "Speed, duplex and VLAN settings",
      "Interface description",
      "MAC address",
      "Physical port number"
    ],
    "correct": [
      0
    ],
    "explanation": "Links need compatible settings."
  },
  {
    "id": "base-41",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which discovery protocol is vendor-neutral?",
    "options": [
      "CDP",
      "PAgP",
      "DTP",
      "LLDP"
    ],
    "correct": [
      3
    ],
    "explanation": "LLDP is IEEE 802.1AB."
  },
  {
    "id": "base-42",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command displays directly connected Cisco neighbors using CDP?",
    "options": [
      "show mac address-table aging-time",
      "show access-lists",
      "show cdp neighbors",
      "show ip route"
    ],
    "correct": [
      2
    ],
    "explanation": "CDP advertises neighbor information."
  },
  {
    "id": "base-43",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What does a voice VLAN allow?",
    "options": [
      "Prevent PoE",
      "Separate voice traffic from access data",
      "Disable all data",
      "Replace DHCP"
    ],
    "correct": [
      1
    ],
    "explanation": "Voice and data can use different VLANs."
  },
  {
    "id": "base-44",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What is router-on-a-stick?",
    "options": [
      "Routing VLANs via tagged subinterfaces",
      "Layer 2 loop prevention",
      "Wireless roaming",
      "Multiple WAN circuits"
    ],
    "correct": [
      0
    ],
    "explanation": "Subinterfaces terminate VLANs on one trunk."
  },
  {
    "id": "base-45",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What is an SVI?",
    "options": [
      "Physical fibre connector",
      "LACP member",
      "Wireless antenna",
      "Logical Layer 3 interface for a VLAN"
    ],
    "correct": [
      3
    ],
    "explanation": "An SVI provides IP connectivity to a VLAN."
  },
  {
    "id": "base-46",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol carries lightweight AP control traffic to a WLC?",
    "options": [
      "LACP",
      "STP",
      "CAPWAP",
      "OSPF"
    ],
    "correct": [
      2
    ],
    "explanation": "CAPWAP supports controller-managed APs."
  },
  {
    "id": "base-47",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a wireless BSSID normally associated with?",
    "options": [
      "SSID password",
      "AP radio virtual interface MAC",
      "Client IP",
      "DHCP scope"
    ],
    "correct": [
      1
    ],
    "explanation": "BSSID identifies a basic service set."
  },
  {
    "id": "base-48",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What does a centrally switched WLAN typically do with client traffic?",
    "options": [
      "Tunnel to controller",
      "Always bridge locally",
      "Use STP to route",
      "Send directly to internet"
    ],
    "correct": [
      0
    ],
    "explanation": "Central switching forwards through the WLC."
  },
  {
    "id": "base-49",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command lists VLAN membership of access ports?",
    "options": [
      "show ip protocols",
      "show ntp associations",
      "show logging",
      "show vlan brief"
    ],
    "correct": [
      3
    ],
    "explanation": "It lists VLANs and access port membership."
  },
  {
    "id": "base-50",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "What does Root Guard prevent?",
    "options": [
      "All broadcasts",
      "MAC learning",
      "All outgoing BPDUs",
      "Protected port becoming path to a superior root"
    ],
    "correct": [
      3
    ],
    "explanation": "Superior BPDUs trigger root-inconsistent state."
  },
  {
    "id": "base-51",
    "topic": "access",
    "difficulty": "easy",
    "type": "single",
    "question": "Which trunk issue can misclassify untagged traffic?",
    "options": [
      "Matching speed",
      "Matching duplex",
      "Native VLAN mismatch",
      "Matching allowed VLANs"
    ],
    "correct": [
      2
    ],
    "explanation": "Both ends should agree on native VLAN."
  },
  {
    "id": "base-52",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which route wins when multiple installed prefixes match?",
    "options": [
      "Oldest route",
      "Longest prefix match",
      "Lowest metric regardless of prefix",
      "Lowest next-hop IP"
    ],
    "correct": [
      1
    ],
    "explanation": "Most specific matching prefix wins."
  },
  {
    "id": "base-53",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What is Cisco administrative distance for a connected route?",
    "options": [
      "0",
      "1",
      "90",
      "110"
    ],
    "correct": [
      0
    ],
    "explanation": "Connected routes have AD 0."
  },
  {
    "id": "base-54",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What is default Cisco administrative distance for a static route?",
    "options": [
      "0",
      "110",
      "120",
      "1"
    ],
    "correct": [
      3
    ],
    "explanation": "Ordinary static routes default to AD 1."
  },
  {
    "id": "base-55",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What is default Cisco administrative distance for OSPF?",
    "options": [
      "120",
      "1",
      "110",
      "90"
    ],
    "correct": [
      2
    ],
    "explanation": "OSPF routes have AD 110."
  },
  {
    "id": "base-56",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What does a floating static route use?",
    "options": [
      "No next hop",
      "Higher AD than preferred route",
      "Lower AD than preferred route",
      "Always longer prefix"
    ],
    "correct": [
      1
    ],
    "explanation": "Higher AD allows backup use."
  },
  {
    "id": "base-57",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command creates a default static route via 192.0.2.1?",
    "options": [
      "ip route 0.0.0.0 0.0.0.0 192.0.2.1",
      "ip default-gateway 0.0.0.0",
      "ip route 255.255.255.255 0.0.0.0 192.0.2.1",
      "network 0.0.0.0"
    ],
    "correct": [
      0
    ],
    "explanation": "A zero-length prefix matches any destination."
  },
  {
    "id": "base-58",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IPv6 prefix represents a default route?",
    "options": [
      "::1/128",
      "FE80::/10",
      "FF00::/8",
      "::/0"
    ],
    "correct": [
      3
    ],
    "explanation": "::/0 matches any IPv6 destination."
  },
  {
    "id": "base-59",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which routing protocol uses link-state advertisements?",
    "options": [
      "ARP",
      "DHCP",
      "OSPF",
      "RIP"
    ],
    "correct": [
      2
    ],
    "explanation": "OSPF distributes link-state information."
  },
  {
    "id": "base-60",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which algorithm computes OSPF shortest paths?",
    "options": [
      "Round robin",
      "CSMA/CD",
      "Dijkstra SPF",
      "Bellman-Ford"
    ],
    "correct": [
      2
    ],
    "explanation": "OSPF builds a shortest-path tree."
  },
  {
    "id": "base-61",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which OSPF area is the backbone?",
    "options": [
      "255",
      "0",
      "1",
      "100"
    ],
    "correct": [
      1
    ],
    "explanation": "Area 0 is the backbone."
  },
  {
    "id": "base-62",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IP protocol number identifies OSPF?",
    "options": [
      "89",
      "6",
      "17",
      "47"
    ],
    "correct": [
      0
    ],
    "explanation": "OSPF runs directly over IP protocol 89."
  },
  {
    "id": "base-63",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which OSPF setting must match for ordinary neighbors on the same link?",
    "options": [
      "Router ID",
      "Interface description",
      "Hostname",
      "Area ID"
    ],
    "correct": [
      3
    ],
    "explanation": "Neighbors must share an area and compatible parameters."
  },
  {
    "id": "base-64",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What should OSPF router IDs be within a routing domain?",
    "options": [
      "Equal to area ID",
      "Equal to subnet mask",
      "Unique",
      "Identical"
    ],
    "correct": [
      2
    ],
    "explanation": "Router IDs identify routers."
  },
  {
    "id": "base-65",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the first OSPF DR election criterion among eligible routers?",
    "options": [
      "Highest interface speed",
      "Highest interface priority",
      "Lowest router ID",
      "Lowest cost"
    ],
    "correct": [
      1
    ],
    "explanation": "Priority is compared before router ID."
  },
  {
    "id": "base-66",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which OSPF priority prevents DR and BDR election?",
    "options": [
      "0",
      "1",
      "100",
      "255"
    ],
    "correct": [
      0
    ],
    "explanation": "Priority zero makes the router ineligible."
  },
  {
    "id": "base-67",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which OSPF network type normally has no DR election?",
    "options": [
      "Broadcast",
      "NBMA",
      "Ethernet broadcast",
      "Point-to-point"
    ],
    "correct": [
      3
    ],
    "explanation": "Point-to-point links do not require DR/BDR."
  },
  {
    "id": "base-68",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command displays OSPF adjacencies?",
    "options": [
      "show vlan brief",
      "show ip nat translations",
      "show ip ospf neighbor",
      "show ip arp"
    ],
    "correct": [
      2
    ],
    "explanation": "It displays neighbors and adjacency state."
  },
  {
    "id": "base-69",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which route code represents OSPF in Cisco IOS?",
    "options": [
      "L",
      "O",
      "S",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "O identifies OSPF routes."
  },
  {
    "id": "base-70",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which route code represents a local interface host route?",
    "options": [
      "D",
      "L",
      "O",
      "S"
    ],
    "correct": [
      1
    ],
    "explanation": "L identifies the local address route."
  },
  {
    "id": "base-71",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command enables IPv6 packet forwarding on IOS?",
    "options": [
      "ipv6 unicast-routing",
      "ip cef only",
      "ipv6 enable only",
      "ip default-gateway"
    ],
    "correct": [
      0
    ],
    "explanation": "Global IPv6 unicast routing enables forwarding."
  },
  {
    "id": "base-72",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What does a first-hop redundancy protocol provide?",
    "options": [
      "Dynamic DNS",
      "Switch loop prevention",
      "Link encryption",
      "Resilient default gateway"
    ],
    "correct": [
      3
    ],
    "explanation": "Multiple routers present a virtual gateway."
  },
  {
    "id": "base-73",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which FHRP is Cisco-developed?",
    "options": [
      "LACP",
      "LLDP",
      "HSRP",
      "VRRP"
    ],
    "correct": [
      2
    ],
    "explanation": "HSRP is Cisco-developed."
  },
  {
    "id": "base-74",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What does OSPF cost generally depend on by default?",
    "options": [
      "IP TTL",
      "Reference bandwidth divided by interface bandwidth",
      "Hop count alone",
      "MAC address"
    ],
    "correct": [
      1
    ],
    "explanation": "OSPF uses bandwidth-based cost."
  },
  {
    "id": "base-75",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What happens when an IPv4 router forwards a packet?",
    "options": [
      "TTL decreases by one",
      "TTL increases",
      "Source IP always changes",
      "Destination IP always changes"
    ],
    "correct": [
      0
    ],
    "explanation": "TTL limits routing loops."
  },
  {
    "id": "base-76",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "What is recursive route lookup?",
    "options": [
      "Repeat DNS requests",
      "Learn MACs from every VLAN",
      "Elect a root bridge",
      "Resolve next-hop reachability through another route"
    ],
    "correct": [
      3
    ],
    "explanation": "A next-hop route can require another lookup."
  },
  {
    "id": "base-77",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which route wins for equal prefixes learned from different protocols, all else suitable?",
    "options": [
      "Highest metric",
      "Lowest TTL",
      "Lower administrative distance",
      "Higher administrative distance"
    ],
    "correct": [
      2
    ],
    "explanation": "AD compares source preference."
  },
  {
    "id": "base-78",
    "topic": "connectivity",
    "difficulty": "easy",
    "type": "single",
    "question": "Which route wins within OSPF for same prefix and same route type?",
    "options": [
      "Lower router ID always",
      "Lower cost",
      "Higher cost",
      "Higher AD"
    ],
    "correct": [
      1
    ],
    "explanation": "OSPF prefers lower cost."
  },
  {
    "id": "base-79",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which DHCP message starts initial IPv4 lease acquisition?",
    "options": [
      "Discover",
      "Offer",
      "Request",
      "ACK"
    ],
    "correct": [
      0
    ],
    "explanation": "The client discovers servers first."
  },
  {
    "id": "base-80",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which Cisco interface command relays DHCP broadcasts to a remote server?",
    "options": [
      "ip helper-address",
      "ip dhcp excluded-address",
      "ip nat inside",
      "ip domain-name"
    ],
    "correct": [
      0
    ],
    "explanation": "IP helper forwards DHCP requests."
  },
  {
    "id": "base-81",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol resolves hostnames to IP addresses?",
    "options": [
      "NTP",
      "SNMP",
      "TFTP",
      "DNS"
    ],
    "correct": [
      3
    ],
    "explanation": "DNS maps names to resource records."
  },
  {
    "id": "base-82",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What is an IPv6 address DNS record type?",
    "options": [
      "MX",
      "PTR",
      "AAAA",
      "A"
    ],
    "correct": [
      2
    ],
    "explanation": "AAAA stores IPv6 addresses."
  },
  {
    "id": "base-83",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol synchronises device clocks?",
    "options": [
      "LACP",
      "NTP",
      "FTP",
      "ARP"
    ],
    "correct": [
      1
    ],
    "explanation": "NTP synchronises time."
  },
  {
    "id": "base-84",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which NAT technique shares one public IP using transport ports?",
    "options": [
      "PAT",
      "Static one-to-one NAT",
      "Proxy ARP",
      "DHCP relay"
    ],
    "correct": [
      0
    ],
    "explanation": "PAT differentiates sessions by ports."
  },
  {
    "id": "base-85",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which command displays active IOS NAT mappings?",
    "options": [
      "show ip ospf database",
      "show vlan brief",
      "show interfaces trunk",
      "show ip nat translations"
    ],
    "correct": [
      3
    ],
    "explanation": "This shows NAT translations."
  },
  {
    "id": "base-86",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the most severe syslog level?",
    "options": [
      "6 Informational",
      "4 Warning",
      "0 Emergency",
      "7 Debug"
    ],
    "correct": [
      2
    ],
    "explanation": "Lower syslog numbers mean higher severity."
  },
  {
    "id": "base-87",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which SNMP version supports authentication and privacy?",
    "options": [
      "SNMPv2 traps only",
      "SNMPv3",
      "SNMPv1",
      "SNMPv2c"
    ],
    "correct": [
      1
    ],
    "explanation": "SNMPv3 supports authPriv."
  },
  {
    "id": "base-88",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol is commonly used for encrypted CLI management?",
    "options": [
      "SSH",
      "Telnet",
      "TFTP",
      "SNMPv1"
    ],
    "correct": [
      0
    ],
    "explanation": "SSH encrypts sessions."
  },
  {
    "id": "base-89",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "Which transport protocol does TFTP use?",
    "options": [
      "TCP",
      "SCTP",
      "ICMP",
      "UDP"
    ],
    "correct": [
      3
    ],
    "explanation": "TFTP uses UDP."
  },
  {
    "id": "base-90",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What is QoS classification?",
    "options": [
      "Encrypt all frames",
      "Assign IP addresses",
      "Elect root bridge",
      "Identify traffic into classes"
    ],
    "correct": [
      3
    ],
    "explanation": "Classification groups traffic for treatment."
  },
  {
    "id": "base-91",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What does traffic policing typically do to excess traffic?",
    "options": [
      "Increase physical speed",
      "Change routing protocol",
      "Drop or remark it",
      "Always buffer indefinitely"
    ],
    "correct": [
      2
    ],
    "explanation": "Policing enforces rate limits."
  },
  {
    "id": "base-92",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What does traffic shaping typically do to excess traffic?",
    "options": [
      "Disable TCP",
      "Buffer and delay it",
      "Always discard immediately",
      "Change VLAN tags only"
    ],
    "correct": [
      1
    ],
    "explanation": "Shaping smooths the sending rate."
  },
  {
    "id": "base-93",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the default TCP destination port for SSH?",
    "options": [
      "22",
      "23",
      "53",
      "443"
    ],
    "correct": [
      0
    ],
    "explanation": "SSH normally uses TCP 22."
  },
  {
    "id": "base-94",
    "topic": "services",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the purpose of a DHCP exclusion?",
    "options": [
      "Remove DNS records",
      "Disable ARP",
      "Enable NAT",
      "Prevent dynamic allocation of specified addresses"
    ],
    "correct": [
      3
    ],
    "explanation": "Excluded addresses are reserved from dynamic allocation."
  },
  {
    "id": "base-95",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which ACL type matches primarily source IPv4 address?",
    "options": [
      "MAC ACL",
      "IPv6 ACL",
      "Standard IPv4 ACL",
      "Extended IPv4 ACL only"
    ],
    "correct": [
      2
    ],
    "explanation": "Standard IPv4 ACLs match source addresses."
  },
  {
    "id": "base-96",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which ACL type can match TCP destination ports?",
    "options": [
      "MAC table",
      "Extended IPv4 ACL",
      "Standard IPv4 ACL",
      "VLAN database"
    ],
    "correct": [
      1
    ],
    "explanation": "Extended ACLs match protocol and Layer 4 fields."
  },
  {
    "id": "base-97",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the implicit final action of a normal IPv4 ACL?",
    "options": [
      "Deny",
      "Permit",
      "Log and permit",
      "Redirect"
    ],
    "correct": [
      0
    ],
    "explanation": "Unmatched packets are denied."
  },
  {
    "id": "base-98",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "How are ordinary IOS ACL entries evaluated?",
    "options": [
      "Bottom up",
      "Most specific first",
      "Random",
      "Top down, first match"
    ],
    "correct": [
      3
    ],
    "explanation": "The first matching ACE determines action."
  },
  {
    "id": "base-99",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which wildcard mask matches exactly one IPv4 address?",
    "options": [
      "0.0.0.255",
      "255.255.255.0",
      "0.0.0.0",
      "255.255.255.255"
    ],
    "correct": [
      2
    ],
    "explanation": "Zero bits must match."
  },
  {
    "id": "base-100",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What does DHCP snooping protect against?",
    "options": [
      "OSPF route loops",
      "DNS caching",
      "STP election only",
      "Rogue DHCP servers"
    ],
    "correct": [
      3
    ],
    "explanation": "Untrusted ports cannot send server replies."
  },
  {
    "id": "base-101",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What does Dynamic ARP Inspection validate against by default on DHCP networks?",
    "options": [
      "DNS cache",
      "NAT table",
      "DHCP snooping bindings",
      "OSPF LSDB"
    ],
    "correct": [
      2
    ],
    "explanation": "DAI verifies IP-to-MAC mappings."
  },
  {
    "id": "base-102",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What does switch port security restrict?",
    "options": [
      "NTP peers",
      "Allowed source MAC addresses",
      "DNS query types",
      "OSPF areas"
    ],
    "correct": [
      1
    ],
    "explanation": "Port security limits or specifies MAC addresses."
  },
  {
    "id": "base-103",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which port-security violation mode normally err-disables the port?",
    "options": [
      "Shutdown",
      "Restrict",
      "Protect",
      "Monitor"
    ],
    "correct": [
      0
    ],
    "explanation": "Shutdown is the default violation mode."
  },
  {
    "id": "base-104",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What does AAA stand for?",
    "options": [
      "Address, Access, Audit",
      "Authentication, ARP, Accounting",
      "Access, Authentication, Availability",
      "Authentication, Authorization, Accounting"
    ],
    "correct": [
      3
    ],
    "explanation": "AAA separates identity, permissions and auditing."
  },
  {
    "id": "base-105",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which protocol provides port-based network access control?",
    "options": [
      "802.3ad",
      "802.11a",
      "802.1X",
      "802.1Q"
    ],
    "correct": [
      2
    ],
    "explanation": "802.1X authenticates access to a port."
  },
  {
    "id": "base-106",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which WLAN security mechanism uses SAE for personal authentication?",
    "options": [
      "Open authentication",
      "WPA3-Personal",
      "WEP",
      "WPA2-Enterprise"
    ],
    "correct": [
      1
    ],
    "explanation": "SAE replaces traditional PSK exchange in WPA3-Personal."
  },
  {
    "id": "base-107",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a site-to-site VPN used for?",
    "options": [
      "Secure connectivity between networks",
      "Assign client DNS names",
      "Prevent all broadcast frames",
      "Replace switch VLANs"
    ],
    "correct": [
      0
    ],
    "explanation": "Site-to-site VPNs protect inter-network traffic."
  },
  {
    "id": "base-108",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What is phishing?",
    "options": [
      "Physical cable failure",
      "Routing loop",
      "Normal DNS lookup",
      "Deceptive attempt to obtain sensitive information"
    ],
    "correct": [
      3
    ],
    "explanation": "Phishing uses deception to obtain access or data."
  },
  {
    "id": "base-109",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which IOS command restricts VTY inbound access to SSH?",
    "options": [
      "ip routing",
      "login banner",
      "transport input ssh",
      "service password-encryption"
    ],
    "correct": [
      2
    ],
    "explanation": "The VTY transport command controls allowed protocols."
  },
  {
    "id": "base-110",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Why is enable secret preferred over enable password?",
    "options": [
      "Enables SSH automatically",
      "Uses no authentication",
      "Stores a hashed secret",
      "Disables console access"
    ],
    "correct": [
      2
    ],
    "explanation": "Enable secret uses a one-way hash."
  },
  {
    "id": "base-111",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What is least privilege?",
    "options": [
      "Share passwords",
      "Grant only required access",
      "Grant admin to every user",
      "Disable all logging"
    ],
    "correct": [
      1
    ],
    "explanation": "Least privilege reduces unnecessary permissions."
  },
  {
    "id": "base-112",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "Which is an example of MFA?",
    "options": [
      "Password plus hardware security key",
      "Two passwords",
      "Username plus password",
      "PIN plus another PIN"
    ],
    "correct": [
      0
    ],
    "explanation": "A security key and password represent different factors."
  },
  {
    "id": "base-113",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a vulnerability?",
    "options": [
      "Attack actor",
      "Security policy",
      "Backup copy",
      "Weakness that may be exploited"
    ],
    "correct": [
      3
    ],
    "explanation": "A vulnerability is an exploitable weakness."
  },
  {
    "id": "base-114",
    "topic": "security",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a threat?",
    "options": [
      "Firewall rule",
      "Encrypted backup",
      "Potential cause of harm",
      "Installed patch"
    ],
    "correct": [
      2
    ],
    "explanation": "A threat may exploit a vulnerability."
  },
  {
    "id": "base-115",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which HTTP method normally retrieves a REST resource?",
    "options": [
      "PATCH",
      "GET",
      "POST",
      "DELETE"
    ],
    "correct": [
      1
    ],
    "explanation": "GET retrieves a representation."
  },
  {
    "id": "base-116",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which HTTP method normally removes a resource?",
    "options": [
      "DELETE",
      "GET",
      "HEAD",
      "OPTIONS"
    ],
    "correct": [
      0
    ],
    "explanation": "DELETE requests removal."
  },
  {
    "id": "base-117",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which HTTP method commonly applies a partial update?",
    "options": [
      "GET",
      "HEAD",
      "OPTIONS",
      "PATCH"
    ],
    "correct": [
      3
    ],
    "explanation": "PATCH applies partial modifications."
  },
  {
    "id": "base-118",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which HTTP status indicates successful resource creation?",
    "options": [
      "401",
      "500",
      "201",
      "404"
    ],
    "correct": [
      2
    ],
    "explanation": "201 Created indicates creation."
  },
  {
    "id": "base-119",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which HTTP status indicates a missing resource?",
    "options": [
      "204",
      "404",
      "200",
      "201"
    ],
    "correct": [
      1
    ],
    "explanation": "404 means Not Found."
  },
  {
    "id": "base-120",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which format represents objects using key-value pairs and braces?",
    "options": [
      "Syslog severity",
      "JSON",
      "Ethernet II",
      "IPv4 header"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON objects contain named values."
  },
  {
    "id": "base-121",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which JSON value is a boolean?",
    "options": [
      "true",
      "\"true\"",
      "1",
      "\"false\""
    ],
    "correct": [
      0
    ],
    "explanation": "Unquoted true is a boolean."
  },
  {
    "id": "base-122",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which JSON structure uses square brackets?",
    "options": [
      "Object",
      "String",
      "Number",
      "Array"
    ],
    "correct": [
      3
    ],
    "explanation": "Arrays contain ordered values."
  },
  {
    "id": "base-123",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the main purpose of network automation?",
    "options": [
      "Remove need for testing",
      "Replace every switch",
      "Repeatable consistent operations",
      "Eliminate all routing"
    ],
    "correct": [
      2
    ],
    "explanation": "Automation reduces repetitive manual work."
  },
  {
    "id": "base-124",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a northbound API in controller architecture?",
    "options": [
      "Interface toward forwarding devices",
      "Interface toward applications",
      "Physical uplink",
      "Console cable"
    ],
    "correct": [
      1
    ],
    "explanation": "Applications interact with controllers through northbound APIs."
  },
  {
    "id": "base-125",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a southbound interface used for?",
    "options": [
      "Controller communication with network devices",
      "User browser bookmarks",
      "DNS zone transfers only",
      "Physical console only"
    ],
    "correct": [
      0
    ],
    "explanation": "Controllers use southbound interfaces to manage devices."
  },
  {
    "id": "base-126",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the control plane responsible for?",
    "options": [
      "Transmitting electrical signals only",
      "Storing user files",
      "Rendering dashboards only",
      "Building forwarding decisions"
    ],
    "correct": [
      3
    ],
    "explanation": "The control plane determines paths."
  },
  {
    "id": "base-127",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is the data plane responsible for?",
    "options": [
      "Writing configuration templates",
      "Issuing certificates only",
      "Forwarding traffic",
      "Electing administrators"
    ],
    "correct": [
      2
    ],
    "explanation": "The data plane applies forwarding decisions."
  },
  {
    "id": "base-128",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is an overlay network?",
    "options": [
      "Unconfigured switch",
      "Logical network over an underlying transport",
      "Physical cabling only",
      "DNS server cluster only"
    ],
    "correct": [
      1
    ],
    "explanation": "Overlays abstract logical connectivity from transport."
  },
  {
    "id": "base-129",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is an underlay network?",
    "options": [
      "Transport infrastructure supporting overlays",
      "Application GUI",
      "JSON schema",
      "User authentication token"
    ],
    "correct": [
      0
    ],
    "explanation": "The underlay provides reachability."
  },
  {
    "id": "base-130",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which tool commonly uses YAML playbooks?",
    "options": [
      "Ansible",
      "Terraform HCL only",
      "Wireshark",
      "PuTTY"
    ],
    "correct": [
      0
    ],
    "explanation": "Ansible playbooks commonly use YAML."
  },
  {
    "id": "base-131",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "Which tool is commonly used for declarative infrastructure provisioning with HCL?",
    "options": [
      "Wireshark",
      "Telnet",
      "Nmap",
      "Terraform"
    ],
    "correct": [
      3
    ],
    "explanation": "Terraform declares desired infrastructure."
  },
  {
    "id": "base-132",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is predictive AI typically used for in network operations?",
    "options": [
      "Replacing Ethernet frames",
      "Assigning VLAN tags physically",
      "Forecasting likely future conditions",
      "Guaranteeing zero outages"
    ],
    "correct": [
      2
    ],
    "explanation": "Predictive models estimate future conditions."
  },
  {
    "id": "base-133",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is generative AI typically used for?",
    "options": [
      "Replacing IP addressing",
      "Producing new content such as configuration drafts",
      "Guaranteeing correct configs",
      "Physically terminating fibre"
    ],
    "correct": [
      1
    ],
    "explanation": "Generative models create content that needs validation."
  },
  {
    "id": "base-134",
    "topic": "automation",
    "difficulty": "easy",
    "type": "single",
    "question": "What is a benefit of controller-based networking?",
    "options": [
      "Centralised policy and management",
      "No need for physical forwarding",
      "No need for authentication",
      "All traffic must use one cable"
    ],
    "correct": [
      0
    ],
    "explanation": "Controllers centralise network management."
  },
  {
    "id": "ccna-135",
    "topic": "fundamentals",
    "question": "Two hosts are on the same VLAN and subnet. Which destination MAC does the sender use for ordinary unicast traffic after ARP?",
    "options": [
      "The broadcast MAC",
      "The receiving host's MAC",
      "The default gateway MAC",
      "The switch management MAC"
    ],
    "correct": [
      1
    ],
    "explanation": "Local IPv4 unicast is delivered directly to the destination MAC.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-136",
    "topic": "fundamentals",
    "question": "A host sends IPv4 traffic to a remote subnet. Which MAC is used on its first Ethernet hop?",
    "options": [
      "Default gateway MAC",
      "Remote host MAC",
      "DNS server MAC",
      "Broadcast MAC"
    ],
    "correct": [
      0
    ],
    "explanation": "The IP destination remains remote, but the local frame targets the next hop.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-137",
    "topic": "fundamentals",
    "question": "A switch receives a frame with destination FF:FF:FF:FF:FF:FF. What does it do?",
    "options": [
      "Routes to all subnets",
      "Sends only to root port",
      "Drops all broadcasts",
      "Floods within the VLAN except ingress"
    ],
    "correct": [
      3
    ],
    "explanation": "Ethernet broadcast flooding is limited to the broadcast domain.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-138",
    "topic": "fundamentals",
    "question": "A workstation has a valid IP and gateway but cannot reach websites by name; public IPs respond. What should be checked first?",
    "options": [
      "LACP mode",
      "Duplex on all switches",
      "DNS configuration",
      "STP root priority"
    ],
    "correct": [
      2
    ],
    "explanation": "Name resolution is implicated when IP connectivity works.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-139",
    "topic": "fundamentals",
    "question": "Which fibre connector is commonly used with SFP optical modules?",
    "options": [
      "F-type",
      "LC",
      "RJ45",
      "BNC"
    ],
    "correct": [
      1
    ],
    "explanation": "LC duplex connectors are common on fibre SFP modules.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-140",
    "topic": "fundamentals",
    "question": "Which cable condition can create late collisions on a legacy Ethernet segment?",
    "options": [
      "Correct VLAN assignment",
      "Duplex mismatch",
      "Correct full duplex at both ends",
      "Matching MTU"
    ],
    "correct": [
      1
    ],
    "explanation": "A half-duplex side can report late collisions when the other side transmits full duplex.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-141",
    "topic": "fundamentals",
    "question": "A switch port is administratively down. What is the most direct IOS action to enable it?",
    "options": [
      "no shutdown",
      "clear arp-cache",
      "ip routing",
      "speed auto"
    ],
    "correct": [
      0
    ],
    "explanation": "The no shutdown command removes administrative shutdown.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-142",
    "topic": "fundamentals",
    "question": "What is the IPv4 limited broadcast address?",
    "options": [
      "0.0.0.0",
      "224.0.0.1",
      "127.0.0.1",
      "255.255.255.255"
    ],
    "correct": [
      3
    ],
    "explanation": "Limited broadcasts are not normally forwarded by routers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-143",
    "topic": "fundamentals",
    "question": "Which IPv6 mechanism performs address resolution instead of ARP?",
    "options": [
      "DNS reverse lookup",
      "OSPFv3",
      "Neighbor Discovery",
      "DHCPv6 relay"
    ],
    "correct": [
      2
    ],
    "explanation": "ICMPv6 Neighbor Solicitation and Advertisement resolve neighbors.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-144",
    "topic": "fundamentals",
    "question": "Which IPv6 address type is not defined?",
    "options": [
      "Multicast",
      "Broadcast",
      "Unicast",
      "Anycast"
    ],
    "correct": [
      1
    ],
    "explanation": "IPv6 uses multicast rather than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-145",
    "topic": "fundamentals",
    "question": "Which device primarily extends Wi-Fi access to wired infrastructure?",
    "options": [
      "Access point",
      "Router exclusively",
      "Patch panel",
      "UPS"
    ],
    "correct": [
      0
    ],
    "explanation": "An AP bridges wireless clients to network connectivity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-146",
    "topic": "fundamentals",
    "question": "What is a benefit of a collapsed-core design for a small campus?",
    "options": [
      "Eliminates access switches",
      "Eliminates routing",
      "Requires one spine per leaf",
      "Combines distribution and core roles"
    ],
    "correct": [
      3
    ],
    "explanation": "A two-tier design merges distribution and core functions.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-147",
    "topic": "fundamentals",
    "question": "Which field in an Ethernet frame detects transmission errors?",
    "options": [
      "Destination MAC",
      "Preamble",
      "FCS",
      "EtherType"
    ],
    "correct": [
      2
    ],
    "explanation": "The frame check sequence carries a CRC.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-148",
    "topic": "fundamentals",
    "question": "Which TCP flag initiates a typical connection?",
    "options": [
      "PSH",
      "SYN",
      "FIN",
      "RST"
    ],
    "correct": [
      1
    ],
    "explanation": "The initiator sends SYN before SYN-ACK and ACK.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-149",
    "topic": "fundamentals",
    "question": "Which transport service is appropriate for low-overhead datagrams without built-in retransmission?",
    "options": [
      "UDP",
      "TCP",
      "ARP",
      "STP"
    ],
    "correct": [
      0
    ],
    "explanation": "UDP does not guarantee delivery or ordering.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-150",
    "topic": "fundamentals",
    "question": "Which address block is used for IPv6 global unicast in current common allocations?",
    "options": [
      "2000::/3",
      "FE80::/10",
      "FF00::/8",
      "::1/128"
    ],
    "correct": [
      0
    ],
    "explanation": "Global unicast allocations commonly use 2000::/3.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-151",
    "topic": "fundamentals",
    "question": "Which IPv4 address belongs to the link-local range?",
    "options": [
      "172.32.20.8",
      "100.64.20.8",
      "192.0.2.8",
      "169.254.20.8"
    ],
    "correct": [
      3
    ],
    "explanation": "IPv4 link-local uses 169.254.0.0/16.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-152",
    "topic": "fundamentals",
    "question": "What is the role of a hypervisor?",
    "options": [
      "Perform DNS recursion",
      "Encrypt wireless frames",
      "Run and isolate virtual machines",
      "Negotiate Ethernet trunks"
    ],
    "correct": [
      2
    ],
    "explanation": "A hypervisor manages virtual machine execution.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-153",
    "topic": "access",
    "question": "VLAN 30 exists on both switches but traffic fails across a trunk whose allowed list is 10,20. What is the fix?",
    "options": [
      "Change management IP",
      "Allow VLAN 30 on the trunk",
      "Change STP priority to zero",
      "Disable IP routing"
    ],
    "correct": [
      1
    ],
    "explanation": "The trunk must carry VLAN 30.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-154",
    "topic": "access",
    "question": "Which IOS command adds VLAN 30 without replacing the existing trunk allowed list?",
    "options": [
      "switchport trunk allowed vlan add 30",
      "switchport trunk allowed vlan 30",
      "switchport access vlan 30",
      "vlan 30 native"
    ],
    "correct": [
      0
    ],
    "explanation": "The add keyword preserves other allowed VLANs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-155",
    "topic": "access",
    "question": "Two switches use identical STP priority in the same VLAN. Which becomes root?",
    "options": [
      "Higher MAC address",
      "Higher IP address",
      "Faster CPU",
      "Lower MAC address"
    ],
    "correct": [
      3
    ],
    "explanation": "With matching priority and system ID, lower MAC wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-156",
    "topic": "access",
    "question": "On a non-root switch, what is the role of the port with the best path to the root bridge?",
    "options": [
      "Alternate port always",
      "Disabled port",
      "Root port",
      "Designated port always"
    ],
    "correct": [
      2
    ],
    "explanation": "Each non-root bridge selects a root port for the spanning-tree instance.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-157",
    "topic": "access",
    "question": "What role does the forwarding port elected for a LAN segment have in STP?",
    "options": [
      "Disabled port",
      "Designated port",
      "Alternate port",
      "Backup port"
    ],
    "correct": [
      1
    ],
    "explanation": "The designated port provides the segment's best path toward the root.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-158",
    "topic": "access",
    "question": "Which RSTP state learns MAC addresses but does not forward user frames?",
    "options": [
      "Learning",
      "Discarding",
      "Forwarding",
      "Disabled"
    ],
    "correct": [
      0
    ],
    "explanation": "Learning populates the MAC table before forwarding.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-159",
    "topic": "access",
    "question": "What does a switch do with a dynamic MAC entry when its aging timer expires?",
    "options": [
      "Converts it to static",
      "Advertises it by OSPF",
      "Moves it to VLAN 1",
      "Removes it"
    ],
    "correct": [
      3
    ],
    "explanation": "Aging removes inactive dynamic entries.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-160",
    "topic": "access",
    "question": "A MAC address moves from Gi1/0/1 to Gi1/0/2 in the same VLAN. What normally happens when the switch sees a frame from it?",
    "options": [
      "Keeps both ports indefinitely",
      "Deletes the VLAN",
      "Changes the host IP",
      "Updates the MAC table to Gi1/0/2"
    ],
    "correct": [
      3
    ],
    "explanation": "Source MAC learning updates the association.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-161",
    "topic": "access",
    "question": "Which command displays learned MAC addresses?",
    "options": [
      "show ip protocols",
      "show interfaces trunk",
      "show mac address-table",
      "show ip route"
    ],
    "correct": [
      2
    ],
    "explanation": "The MAC table lists learned Layer 2 destinations.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-162",
    "topic": "access",
    "question": "Which Cisco protocol negotiates EtherChannel using desirable and auto?",
    "options": [
      "CDP",
      "PAgP",
      "LACP",
      "DTP"
    ],
    "correct": [
      1
    ],
    "explanation": "PAgP uses desirable/auto; LACP uses active/passive.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-163",
    "topic": "access",
    "question": "Which PAgP pairing can form an EtherChannel with compatible settings?",
    "options": [
      "Desirable and auto",
      "Auto and auto",
      "Passive and passive",
      "Active and auto"
    ],
    "correct": [
      0
    ],
    "explanation": "Desirable initiates PAgP negotiation.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-164",
    "topic": "access",
    "question": "Two trunk ports are configured with LACP passive. Why does the bundle fail to negotiate?",
    "options": [
      "Both initiate simultaneously",
      "Passive uses PAgP",
      "LACP requires routed ports",
      "Neither initiates LACP"
    ],
    "correct": [
      3
    ],
    "explanation": "At least one LACP endpoint must be active.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-165",
    "topic": "access",
    "question": "What does an EtherChannel look like to spanning tree?",
    "options": [
      "A routed loopback",
      "A wireless tunnel",
      "One logical link",
      "Every physical link as an independent path"
    ],
    "correct": [
      2
    ],
    "explanation": "STP treats a functioning bundle as a single logical interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-166",
    "topic": "access",
    "question": "Which command creates a router subinterface's VLAN 40 tag?",
    "options": [
      "ip helper-address 40",
      "encapsulation dot1Q 40",
      "switchport access vlan 40",
      "vlan database 40"
    ],
    "correct": [
      1
    ],
    "explanation": "The subinterface terminates frames tagged with VLAN 40.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-167",
    "topic": "access",
    "question": "A multilayer switch has operational SVIs but cannot route between them. Which global feature may be missing?",
    "options": [
      "ip routing",
      "spanning-tree portfast",
      "switchport mode trunk",
      "service password-encryption"
    ],
    "correct": [
      0
    ],
    "explanation": "IP routing enables Layer 3 forwarding on supported switches.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-168",
    "topic": "access",
    "question": "What is needed for an SVI to be operational on a typical Catalyst switch?",
    "options": [
      "Only an IP address",
      "Only a trunk description",
      "A DHCP server",
      "VLAN exists and has an active forwarding member port, with SVI enabled"
    ],
    "correct": [
      3
    ],
    "explanation": "Typical SVI autostate depends on an active Layer 2 VLAN.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-169",
    "topic": "access",
    "question": "Which command disables CDP globally?",
    "options": [
      "no ip routing",
      "no spanning-tree vlan 1",
      "no cdp run",
      "no lldp transmit"
    ],
    "correct": [
      2
    ],
    "explanation": "CDP global operation is controlled by cdp run.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-170",
    "topic": "access",
    "question": "Which management connection is independent of normal production IP reachability?",
    "options": [
      "HTTPS over production network",
      "SNMP polling over production network",
      "Local serial console",
      "SSH over production network"
    ],
    "correct": [
      2
    ],
    "explanation": "A local console provides out-of-band access without production IP.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-171",
    "topic": "access",
    "question": "What is the main advantage of a local switching WLAN design at a remote branch?",
    "options": [
      "SSID becomes an IP subnet",
      "Client traffic can remain at the branch",
      "All client packets must traverse the controller",
      "No AP authentication is required"
    ],
    "correct": [
      1
    ],
    "explanation": "Local switching can bridge client traffic locally.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-172",
    "topic": "access",
    "question": "What information must match to allow a client to join a protected WLAN?",
    "options": [
      "Compatible security and credentials",
      "AP management IP and client IP",
      "Switch root bridge ID",
      "OSPF process ID"
    ],
    "correct": [
      0
    ],
    "explanation": "Clients require compatible authentication and encryption settings.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-173",
    "topic": "access",
    "question": "A WLAN uses WPA2-Enterprise. Which backend protocol is commonly used between authenticator and authentication server?",
    "options": [
      "ARP",
      "NTP",
      "LACP",
      "RADIUS"
    ],
    "correct": [
      3
    ],
    "explanation": "Enterprise wireless typically uses 802.1X and RADIUS.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-174",
    "topic": "access",
    "question": "What does a wireless channel represent?",
    "options": [
      "A TCP session",
      "A DHCP option",
      "A frequency range for transmission",
      "A VLAN number"
    ],
    "correct": [
      2
    ],
    "explanation": "Wireless radios communicate on configured frequency channels.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-175",
    "topic": "connectivity",
    "question": "A router has routes to 10.0.0.0/8 via A and 10.20.0.0/16 via B. Where does 10.20.5.4 go?",
    "options": [
      "Default route only",
      "B",
      "A",
      "Both equally"
    ],
    "correct": [
      1
    ],
    "explanation": "The /16 is the longest matching prefix.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-176",
    "topic": "connectivity",
    "question": "A router has an installed /24 OSPF route and an installed /16 static route matching a destination. Which is used?",
    "options": [
      "/24 OSPF",
      "/16 static",
      "Both regardless of prefix",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Longest prefix match precedes AD comparison during forwarding.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-177",
    "topic": "connectivity",
    "question": "Which next hop is used if no more specific route matches and a default route exists?",
    "options": [
      "Highest MAC address",
      "OSPF router ID",
      "DNS server",
      "Default route next hop"
    ],
    "correct": [
      3
    ],
    "explanation": "The default route is the least specific match.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-178",
    "topic": "connectivity",
    "question": "Which IOS command displays the routing table for IPv6?",
    "options": [
      "show ipv6 neighbors only",
      "show interfaces trunk",
      "show ipv6 route",
      "show ip route"
    ],
    "correct": [
      2
    ],
    "explanation": "IPv6 routes have their own routing table display.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-179",
    "topic": "connectivity",
    "question": "Which IOS command configures a static IPv6 route via global next hop 2001:db8:1::2?",
    "options": [
      "ipv6 ospf 1 area 0",
      "ipv6 route 2001:db8:2::/64 2001:db8:1::2",
      "ip route 2001:db8:2::/64 2001:db8:1::2",
      "ipv6 address 2001:db8:2::/64"
    ],
    "correct": [
      1
    ],
    "explanation": "IPv6 static routes use ipv6 route.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-180",
    "topic": "connectivity",
    "question": "When a static IPv6 route uses a link-local next hop, what additional information is normally required?",
    "options": [
      "VLAN database password",
      "Outgoing interface",
      "Remote DNS name",
      "OSPF process ID"
    ],
    "correct": [
      1
    ],
    "explanation": "Link-local addresses are scoped to an interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-181",
    "topic": "connectivity",
    "question": "Which OSPF neighbor state indicates a completed adjacency?",
    "options": [
      "FULL",
      "INIT",
      "DOWN",
      "EXSTART"
    ],
    "correct": [
      0
    ],
    "explanation": "FULL indicates synchronized link-state databases for an adjacency.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-182",
    "topic": "connectivity",
    "question": "Two DROTHER routers on broadcast OSPF Ethernet stay in 2-WAY with each other. Is this expected?",
    "options": [
      "No, every pair must be FULL",
      "No, 2-WAY means authentication failure",
      "No, the area must be nonzero",
      "Yes, full adjacency is normally with DR/BDR"
    ],
    "correct": [
      3
    ],
    "explanation": "DROTHERs normally remain 2-WAY with each other.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-183",
    "topic": "connectivity",
    "question": "What does an OSPF passive interface do?",
    "options": [
      "Disables the interface physically",
      "Forces DR election",
      "Advertises the connected network when included but sends no hellos there",
      "Stops advertising every route"
    ],
    "correct": [
      2
    ],
    "explanation": "Passive interfaces suppress adjacency formation on that interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-184",
    "topic": "connectivity",
    "question": "Two OSPF routers share a link and compatible settings but use different local process IDs. Can they become neighbors?",
    "options": [
      "Only if router IDs are identical",
      "Yes",
      "No",
      "Only if DR priority is zero"
    ],
    "correct": [
      1
    ],
    "explanation": "OSPF process IDs are locally significant.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-185",
    "topic": "connectivity",
    "question": "Two OSPF routers use different hello intervals on an ordinary broadcast link. What is likely?",
    "options": [
      "Neighbor adjacency fails",
      "They automatically negotiate the shorter interval",
      "They form LACP instead",
      "The higher router ID wins immediately"
    ],
    "correct": [
      0
    ],
    "explanation": "Hello/dead intervals must be compatible.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-186",
    "topic": "connectivity",
    "question": "What happens when a better-priority OSPF router joins a broadcast network with an existing DR?",
    "options": [
      "New router always preempts",
      "All routers restart",
      "OSPF changes area",
      "Existing DR normally remains until it fails or election restarts"
    ],
    "correct": [
      3
    ],
    "explanation": "OSPF DR election is non-preemptive.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-187",
    "topic": "connectivity",
    "question": "Which IOS command explicitly sets an OSPF router ID under router ospf configuration?",
    "options": [
      "ip ospf cost 1",
      "network 1.1.1.1 0.0.0.0 area 0",
      "router-id 1.1.1.1",
      "ip address 1.1.1.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The router-id command specifies the ID.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-188",
    "topic": "connectivity",
    "question": "Which OSPF multicast group is AllSPFRouters for IPv4?",
    "options": [
      "239.255.255.250",
      "224.0.0.5",
      "224.0.0.6",
      "224.0.0.9"
    ],
    "correct": [
      1
    ],
    "explanation": "224.0.0.5 reaches all OSPF routers on the segment.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-189",
    "topic": "connectivity",
    "question": "Which OSPF multicast group is AllDRouters for IPv4?",
    "options": [
      "224.0.0.6",
      "224.0.0.5",
      "224.0.0.9",
      "224.0.0.10"
    ],
    "correct": [
      0
    ],
    "explanation": "224.0.0.6 targets DR and BDR.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-190",
    "topic": "connectivity",
    "question": "What is the OSPF cost of a 10 Mbps interface using a 100 Mbps reference bandwidth?",
    "options": [
      "10",
      "1",
      "100",
      "1000"
    ],
    "correct": [
      0
    ],
    "explanation": "100 divided by 10 equals 10.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-191",
    "topic": "connectivity",
    "question": "Two OSPF paths have costs 10+20 and 15+10. Which is preferred for the same prefix and route type?",
    "options": [
      "First path",
      "Both equal",
      "Neither",
      "Second path"
    ],
    "correct": [
      3
    ],
    "explanation": "The second total is 25 versus 30.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-192",
    "topic": "connectivity",
    "question": "In IOS output O 10.1.0.0/16 [110/20], what is 20?",
    "options": [
      "Prefix length",
      "Router ID",
      "OSPF metric",
      "Administrative distance"
    ],
    "correct": [
      2
    ],
    "explanation": "The brackets show administrative distance and metric.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-193",
    "topic": "connectivity",
    "question": "In IOS output S 192.0.2.0/24 [5/0], what is 5?",
    "options": [
      "VLAN ID",
      "Administrative distance",
      "Hop count",
      "Prefix length"
    ],
    "correct": [
      1
    ],
    "explanation": "The first value in brackets is AD.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-194",
    "topic": "connectivity",
    "question": "Which route provides a directly connected network when its interface is up and has an address?",
    "options": [
      "C route",
      "O route",
      "S route",
      "B route"
    ],
    "correct": [
      0
    ],
    "explanation": "C denotes connected.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-195",
    "topic": "connectivity",
    "question": "What is the first action when a router has no matching route and no default route?",
    "options": [
      "Flood all interfaces",
      "Forward to DNS",
      "Send an ARP for every network",
      "Drop the packet"
    ],
    "correct": [
      3
    ],
    "explanation": "Without a route, forwarding cannot proceed.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-196",
    "topic": "connectivity",
    "question": "What does HSRP present to hosts?",
    "options": [
      "A DNS record only",
      "A VLAN tag only",
      "Virtual IP and virtual MAC",
      "Each physical router's IP simultaneously as one IP"
    ],
    "correct": [
      2
    ],
    "explanation": "Hosts use the virtual gateway identity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-197",
    "topic": "connectivity",
    "question": "Which HSRP router normally forwards traffic for the virtual gateway?",
    "options": [
      "Disabled",
      "Active",
      "Standby",
      "Listening only"
    ],
    "correct": [
      1
    ],
    "explanation": "The active router owns forwarding responsibility.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-198",
    "topic": "connectivity",
    "question": "What is the purpose of HSRP preempt?",
    "options": [
      "Allow higher-priority router to take active role",
      "Disable failover",
      "Disable ARP",
      "Force lower-priority router active"
    ],
    "correct": [
      0
    ],
    "explanation": "Preemption lets a preferred router reclaim active status.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-199",
    "topic": "connectivity",
    "question": "Which command displays HSRP group status on IOS?",
    "options": [
      "show etherchannel summary",
      "show ip nat statistics",
      "show vlan brief",
      "show standby brief"
    ],
    "correct": [
      3
    ],
    "explanation": "The output summarises active/standby roles.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-200",
    "topic": "services",
    "question": "Which DHCP message contains an offered IP address before a client selects it?",
    "options": [
      "Offer",
      "Discover",
      "Request",
      "Release"
    ],
    "correct": [
      0
    ],
    "explanation": "The server sends DHCPOFFER.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-201",
    "topic": "services",
    "question": "Which DHCP message confirms an accepted lease?",
    "options": [
      "Discover",
      "Offer",
      "Decline",
      "ACK"
    ],
    "correct": [
      3
    ],
    "explanation": "DHCPACK confirms the configuration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-202",
    "topic": "services",
    "question": "What is a DHCP reservation based on commonly?",
    "options": [
      "VLAN name only",
      "DNS TTL",
      "Client identifier or MAC address",
      "OSPF router ID"
    ],
    "correct": [
      2
    ],
    "explanation": "Reservations associate clients with predetermined IPs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-203",
    "topic": "services",
    "question": "A branch client receives 169.254.5.9 after boot. What is a likely issue?",
    "options": [
      "NAT overloaded",
      "DHCP lease acquisition failed",
      "DNS automatically assigned it",
      "OSPF assigned it"
    ],
    "correct": [
      1
    ],
    "explanation": "Hosts can self-assign link-local addresses after DHCP failure.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-204",
    "topic": "services",
    "question": "What is the typical UDP server port for DHCPv4?",
    "options": [
      "67",
      "68",
      "53",
      "69"
    ],
    "correct": [
      0
    ],
    "explanation": "Servers listen on UDP 67; clients on 68.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-205",
    "topic": "services",
    "question": "Which DNS record maps a name to an IPv4 address?",
    "options": [
      "AAAA",
      "MX",
      "PTR",
      "A"
    ],
    "correct": [
      3
    ],
    "explanation": "A records hold IPv4 addresses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-206",
    "topic": "services",
    "question": "Which DNS record is used for reverse lookup?",
    "options": [
      "TXT",
      "CNAME",
      "PTR",
      "MX"
    ],
    "correct": [
      2
    ],
    "explanation": "PTR records identify names in reverse zones.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-207",
    "topic": "services",
    "question": "What is the purpose of static NAT?",
    "options": [
      "Prevent all inbound traffic",
      "Persistent mapping between an inside local and inside global address",
      "Dynamically assign VLAN IDs",
      "Synchronise DNS records"
    ],
    "correct": [
      1
    ],
    "explanation": "Static NAT creates a fixed address mapping.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-208",
    "topic": "services",
    "question": "Which IOS interface command identifies the internal NAT side?",
    "options": [
      "ip nat inside",
      "ip nat outside",
      "ip nat pool",
      "ip nat translation"
    ],
    "correct": [
      0
    ],
    "explanation": "The inside interface is marked with ip nat inside.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-209",
    "topic": "services",
    "question": "Which QoS field is in the IP header and commonly used for marking?",
    "options": [
      "802.1Q VLAN ID",
      "TCP sequence number",
      "Ethernet FCS",
      "DSCP"
    ],
    "correct": [
      3
    ],
    "explanation": "DSCP is a six-bit IP traffic marking.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-210",
    "topic": "services",
    "question": "What is the numerical DSCP value of expedited forwarding (EF)?",
    "options": [
      "0",
      "8",
      "63",
      "46"
    ],
    "correct": [
      3
    ],
    "explanation": "EF uses binary 101110, decimal 46.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-211",
    "topic": "services",
    "question": "Which syslog severity number corresponds to warning?",
    "options": [
      "6",
      "7",
      "4",
      "0"
    ],
    "correct": [
      2
    ],
    "explanation": "Warning is level 4.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-212",
    "topic": "services",
    "question": "Which command displays NTP peer information on IOS?",
    "options": [
      "show spanning-tree",
      "show ntp associations",
      "show ip nat translations",
      "show access-lists"
    ],
    "correct": [
      1
    ],
    "explanation": "NTP associations show peers and synchronization information.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-213",
    "topic": "services",
    "question": "What is an SNMP trap?",
    "options": [
      "Unsolicited notification from agent",
      "Periodic GET from manager",
      "Encrypted CLI session",
      "DNS response"
    ],
    "correct": [
      0
    ],
    "explanation": "A trap notifies a manager of an event.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-214",
    "topic": "services",
    "question": "Which file transfer protocol uses SSH for encrypted transport?",
    "options": [
      "TFTP",
      "FTP without TLS",
      "Telnet",
      "SFTP"
    ],
    "correct": [
      3
    ],
    "explanation": "SFTP runs over SSH.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-215",
    "topic": "services",
    "question": "Which IOS command identifies an NTP server at 192.0.2.10?",
    "options": [
      "logging trap 192.0.2.10",
      "snmp-server community 192.0.2.10",
      "ntp server 192.0.2.10",
      "ip helper-address 192.0.2.10"
    ],
    "correct": [
      2
    ],
    "explanation": "ntp server configures a time source.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-216",
    "topic": "security",
    "question": "An extended ACL permits TCP destination port 443 but has no other entries. What happens to unmatched traffic?",
    "options": [
      "Logged and allowed",
      "Denied implicitly",
      "Permitted implicitly",
      "Redirected to HTTPS"
    ],
    "correct": [
      1
    ],
    "explanation": "An implicit deny follows the configured entries.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-217",
    "topic": "security",
    "question": "Which keyword matches any IPv4 address in an IOS ACL?",
    "options": [
      "any",
      "host",
      "eq",
      "permit"
    ],
    "correct": [
      0
    ],
    "explanation": "any represents all addresses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-218",
    "topic": "security",
    "question": "Which ACL entry matches only source 192.0.2.10 in a standard ACL?",
    "options": [
      "permit 192.0.2.10 0.0.0.255",
      "permit any",
      "permit 192.0.2.10 255.255.255.255",
      "permit host 192.0.2.10"
    ],
    "correct": [
      3
    ],
    "explanation": "host means exact address match.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-219",
    "topic": "security",
    "question": "Which IOS interface command applies IPv4 ACL 101 to incoming packets?",
    "options": [
      "ip access-class 101 in",
      "ip route 101 in",
      "ip access-group 101 in",
      "access-list 101 in"
    ],
    "correct": [
      2
    ],
    "explanation": "ip access-group applies an IP ACL to an interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-220",
    "topic": "security",
    "question": "Where are extended ACLs commonly placed as a design guideline?",
    "options": [
      "Only on loopbacks",
      "Only on access points",
      "Near the traffic source",
      "Always nearest destination"
    ],
    "correct": [
      2
    ],
    "explanation": "Early filtering avoids carrying unwanted traffic unnecessarily.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-221",
    "topic": "security",
    "question": "Where are standard IPv4 ACLs commonly placed as a guideline?",
    "options": [
      "Only on console",
      "Near the destination",
      "Always near source",
      "Only on trunk ports"
    ],
    "correct": [
      1
    ],
    "explanation": "Source-only filtering near destination avoids unintended blocking elsewhere.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-222",
    "topic": "security",
    "question": "Which command displays ACL entries and match counters?",
    "options": [
      "show access-lists",
      "show ip route",
      "show cdp neighbors",
      "show etherchannel summary"
    ],
    "correct": [
      0
    ],
    "explanation": "ACL output includes entries and hit counters.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-223",
    "topic": "security",
    "question": "On a DHCP snooping switch, which port should ordinarily be trusted?",
    "options": [
      "Every user access port",
      "Unused port",
      "Guest client port",
      "Uplink toward legitimate DHCP server"
    ],
    "correct": [
      3
    ],
    "explanation": "Trusted ports may receive DHCP server replies.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-224",
    "topic": "security",
    "question": "What does port-security sticky learning do?",
    "options": [
      "Stops all learning",
      "Changes IP addresses",
      "Learns secure MACs into running configuration",
      "Encrypts MAC addresses"
    ],
    "correct": [
      2
    ],
    "explanation": "Sticky MACs are learned as secure configuration entries.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-225",
    "topic": "security",
    "question": "Which port-security mode silently drops violating frames without incrementing the violation counter in typical IOS behavior?",
    "options": [
      "Errdisable",
      "Protect",
      "Restrict",
      "Shutdown"
    ],
    "correct": [
      1
    ],
    "explanation": "Protect drops unknown violating source MACs without normal violation reporting.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-226",
    "topic": "security",
    "question": "Which port-security mode drops violating frames and increments violation count but keeps port up?",
    "options": [
      "Restrict",
      "Protect",
      "Shutdown",
      "Disabled"
    ],
    "correct": [
      0
    ],
    "explanation": "Restrict reports violations while preserving port operation.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-227",
    "topic": "security",
    "question": "What is the role of authorization in AAA?",
    "options": [
      "Prove identity only",
      "Collect accounting records only",
      "Assign VLAN tags physically",
      "Determine permitted actions"
    ],
    "correct": [
      3
    ],
    "explanation": "Authorization decides access rights after identity is established.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-228",
    "topic": "security",
    "question": "What is the role of accounting in AAA?",
    "options": [
      "Verify password only",
      "Assign static routes",
      "Record activity and usage",
      "Encrypt all data"
    ],
    "correct": [
      2
    ],
    "explanation": "Accounting records session and command activity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-229",
    "topic": "security",
    "question": "Which protocol typically separates authentication, authorization and accounting for device administration and uses TCP 49?",
    "options": [
      "SNMPv2c",
      "TACACS+",
      "RADIUS",
      "LDAP over UDP"
    ],
    "correct": [
      1
    ],
    "explanation": "TACACS+ uses TCP port 49 and supports granular device administration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-230",
    "topic": "security",
    "question": "Which protocol suite commonly protects IP-layer VPN traffic?",
    "options": [
      "DNS",
      "IPsec",
      "STP",
      "LLDP"
    ],
    "correct": [
      1
    ],
    "explanation": "IPsec provides IP-layer security services.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-231",
    "topic": "security",
    "question": "What is a key purpose of a remote-access VPN?",
    "options": [
      "Connect an individual remote user securely to a network",
      "Elect a campus STP root",
      "Replace Ethernet framing",
      "Advertise public DNS"
    ],
    "correct": [
      0
    ],
    "explanation": "Remote-access VPNs provide protected user connectivity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-232",
    "topic": "security",
    "question": "What does a certificate help establish in TLS?",
    "options": [
      "An IP routing metric",
      "A VLAN native tag",
      "A DHCP lease duration",
      "Identity associated with a public key"
    ],
    "correct": [
      3
    ],
    "explanation": "Certificates bind identity information to a public key.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-233",
    "topic": "security",
    "question": "Which wireless security mode uses a shared passphrase with PSK in WPA2?",
    "options": [
      "802.1X EAP-TLS only",
      "Open authentication",
      "WPA2-Personal",
      "WPA2-Enterprise"
    ],
    "correct": [
      2
    ],
    "explanation": "WPA2-Personal derives keys from a shared passphrase.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-234",
    "topic": "security",
    "question": "What is a security benefit of disabling unused switch ports?",
    "options": [
      "Eliminates routing loops everywhere",
      "Reduces opportunities for unauthorized physical access",
      "Guarantees every VLAN is secure",
      "Improves DNS cache"
    ],
    "correct": [
      1
    ],
    "explanation": "Unused ports should not provide unexpected network access.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-235",
    "topic": "security",
    "question": "Which action most directly mitigates known software vulnerabilities?",
    "options": [
      "Apply validated security patches",
      "Increase DHCP lease",
      "Change interface description",
      "Disable NTP"
    ],
    "correct": [
      0
    ],
    "explanation": "Patches address known software flaws.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-236",
    "topic": "automation",
    "question": "Which HTTP method generally replaces a resource at a known URI?",
    "options": [
      "GET",
      "HEAD",
      "DELETE",
      "PUT"
    ],
    "correct": [
      3
    ],
    "explanation": "PUT requests creation or replacement at the target URI.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-237",
    "topic": "automation",
    "question": "Which HTTP method commonly submits data to create a subordinate resource?",
    "options": [
      "HEAD",
      "OPTIONS",
      "POST",
      "GET"
    ],
    "correct": [
      2
    ],
    "explanation": "POST submits data for server processing.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-238",
    "topic": "automation",
    "question": "Which HTTP status indicates unauthenticated or invalid authentication credentials?",
    "options": [
      "201",
      "401",
      "403",
      "404"
    ],
    "correct": [
      1
    ],
    "explanation": "401 indicates authentication is required or failed.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-239",
    "topic": "automation",
    "question": "Which HTTP status commonly means access is forbidden despite the request being understood?",
    "options": [
      "403",
      "401",
      "201",
      "204"
    ],
    "correct": [
      0
    ],
    "explanation": "403 indicates the server refuses authorization.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-240",
    "topic": "automation",
    "question": "Which HTTP status indicates success with no response content?",
    "options": [
      "204",
      "404",
      "500",
      "301"
    ],
    "correct": [
      0
    ],
    "explanation": "204 is No Content.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-241",
    "topic": "automation",
    "question": "Which HTTP header commonly identifies the media type of a JSON request body?",
    "options": [
      "Accept-Language: application/json",
      "Host: application/json",
      "Cache-Control: application/json",
      "Content-Type: application/json"
    ],
    "correct": [
      3
    ],
    "explanation": "Content-Type identifies the request representation.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-242",
    "topic": "automation",
    "question": "Which HTTP header commonly requests a JSON response representation?",
    "options": [
      "Host: application/json",
      "Date: application/json",
      "Accept: application/json",
      "Content-Length: application/json"
    ],
    "correct": [
      2
    ],
    "explanation": "Accept expresses preferred response media types.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-243",
    "topic": "automation",
    "question": "Which is valid JSON?",
    "options": [
      "{\"vlan\": 20,}",
      "{\"vlan\": 20}",
      "{vlan: 20}",
      "{'vlan': 20}"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON property names require double quotes and trailing commas are invalid.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-244",
    "topic": "automation",
    "question": "In JSON, what is the type of value in {\"enabled\": false}?",
    "options": [
      "Boolean",
      "String",
      "Number",
      "Array"
    ],
    "correct": [
      0
    ],
    "explanation": "Unquoted false is a JSON boolean.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-245",
    "topic": "automation",
    "question": "In JSON, what is the type of value in {\"ports\": [1,2]}?",
    "options": [
      "Object",
      "String",
      "Boolean",
      "Array"
    ],
    "correct": [
      3
    ],
    "explanation": "Square brackets denote arrays.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-246",
    "topic": "automation",
    "question": "What does an API token commonly provide?",
    "options": [
      "An OSPF metric",
      "A physical interface identifier",
      "Credentials for authenticated API requests",
      "A VLAN ID"
    ],
    "correct": [
      2
    ],
    "explanation": "Tokens can authenticate and authorize API calls.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-247",
    "topic": "automation",
    "question": "What is idempotence in configuration automation?",
    "options": [
      "Configuration never changes",
      "Repeated application has the same intended end state",
      "Every execution creates a new duplicate",
      "All commands execute randomly"
    ],
    "correct": [
      1
    ],
    "explanation": "Idempotent operations converge without unwanted repeated changes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-248",
    "topic": "automation",
    "question": "What is a benefit of a source-controlled network configuration template?",
    "options": [
      "Reviewable change history",
      "Guarantees no outage",
      "Eliminates credentials",
      "Removes validation requirements"
    ],
    "correct": [
      0
    ],
    "explanation": "Version control tracks changes and supports review.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-249",
    "topic": "automation",
    "question": "What is a controller's centralized view useful for?",
    "options": [
      "Replacing all physical links",
      "Removing need for forwarding hardware",
      "Guaranteeing all devices have identical IPs",
      "Consistent policy and network-wide visibility"
    ],
    "correct": [
      3
    ],
    "explanation": "Controllers can coordinate configuration and visibility.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-250",
    "topic": "automation",
    "question": "What does fabric encapsulation commonly enable?",
    "options": [
      "Remove all IP headers permanently",
      "Disable routing",
      "Replace DNS",
      "Transport logical overlay traffic across the underlay"
    ],
    "correct": [
      3
    ],
    "explanation": "Encapsulation carries logical traffic through a transport network.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-251",
    "topic": "automation",
    "question": "What is a risk of applying AI-generated IOS configuration without review?",
    "options": [
      "The device cannot accept CLI commands",
      "All packets become encrypted",
      "Invalid or harmful configuration may be deployed",
      "Every command is guaranteed valid"
    ],
    "correct": [
      2
    ],
    "explanation": "Generated configurations require verification.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-252",
    "topic": "automation",
    "question": "Which task is an example of predictive analytics?",
    "options": [
      "Convert an IP to binary manually",
      "Estimate interface saturation from historical metrics",
      "Generate an email draft",
      "Create a VLAN by console command"
    ],
    "correct": [
      1
    ],
    "explanation": "Predictive analytics forecasts likely future outcomes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-253",
    "topic": "fundamentals",
    "question": "Which TWO are private IPv4 addresses?",
    "options": [
      "10.22.1.3",
      "172.31.4.9",
      "172.32.1.3",
      "192.0.2.10"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "RFC 1918 includes 10/8 and 172.16/12.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-254",
    "topic": "fundamentals",
    "question": "Which TWO are functions of TCP?",
    "options": [
      "Retransmission of lost data",
      "MAC address learning",
      "VLAN tagging",
      "Ordered delivery"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "TCP uses sequence numbers and retransmissions.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-255",
    "topic": "access",
    "question": "Which TWO can negotiate EtherChannel?",
    "options": [
      "CDP",
      "LLDP",
      "LACP",
      "PAgP"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "LACP and PAgP negotiate link aggregation.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-256",
    "topic": "access",
    "question": "Which TWO features protect STP topology at appropriate ports?",
    "options": [
      "NAT overload",
      "BPDU Guard",
      "Root Guard",
      "DHCP relay"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "BPDU Guard and Root Guard enforce STP boundaries.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-257",
    "topic": "connectivity",
    "question": "Which TWO are OSPF neighbor compatibility requirements on ordinary broadcast links?",
    "options": [
      "Matching area ID",
      "Matching hello/dead timers",
      "Matching local process ID",
      "Matching router ID"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Area and timers must be compatible; router IDs must be unique.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-258",
    "topic": "connectivity",
    "question": "Which TWO route attributes are shown in [110/20]?",
    "options": [
      "Metric",
      "VLAN ID",
      "Interface MTU",
      "Administrative distance"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "IOS displays AD followed by metric.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-259",
    "topic": "services",
    "question": "Which TWO protocols normally use UDP for their basic operation?",
    "options": [
      "SSH",
      "HTTPS over TCP",
      "NTP",
      "TFTP"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "NTP and TFTP use UDP.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-260",
    "topic": "services",
    "question": "Which TWO DHCPv4 messages are normally sent by the server during initial DORA?",
    "options": [
      "Discover",
      "Request",
      "Offer",
      "ACK"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "The server sends Offer and ACK.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-261",
    "topic": "security",
    "question": "Which TWO are Layer 2 security features?",
    "options": [
      "NTP authentication",
      "DHCP snooping",
      "Dynamic ARP Inspection",
      "OSPF cost"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Snooping and DAI protect local switching domains.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-262",
    "topic": "security",
    "question": "Which TWO are independent authentication factor types?",
    "options": [
      "Something you know",
      "Something you possess",
      "Two different passwords",
      "Two different PINs"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Knowledge and possession are distinct factors.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-263",
    "topic": "automation",
    "question": "Which TWO are valid JSON scalar values?",
    "options": [
      "42",
      "undefined",
      "NaN",
      "true"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "JSON supports booleans and finite numbers, not undefined or NaN.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-264",
    "topic": "automation",
    "question": "Which TWO are configuration automation tools in the CCNA syllabus?",
    "options": [
      "STP",
      "ARP",
      "Ansible",
      "Terraform"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "Ansible and Terraform automate infrastructure configuration and provisioning.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-265",
    "topic": "fundamentals",
    "question": "IPv6 uses broadcast addresses to discover neighbors.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "IPv6 uses multicast-based Neighbor Discovery.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-266",
    "topic": "access",
    "question": "An 802.1Q trunk can carry multiple VLANs.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "Tags distinguish VLAN traffic on a shared link.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-267",
    "topic": "connectivity",
    "question": "OSPF process IDs must match between neighboring Cisco routers.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Process IDs are locally significant.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-268",
    "topic": "services",
    "question": "NTP is used to synchronise device clocks.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "NTP provides network time synchronization.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-269",
    "topic": "security",
    "question": "A standard IPv4 ACL can match TCP destination port 443.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Extended IPv4 ACLs match transport ports.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-270",
    "topic": "automation",
    "question": "JSON object property names must be double-quoted strings.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "JSON requires quoted object member names.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-271",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /17?",
    "options": [
      "255.255.128.0",
      "255.255.0.0",
      "255.255.192.0",
      "255.255.224.0"
    ],
    "correct": [
      0
    ],
    "explanation": "A /17 mask has 17 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-272",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /17 IPv4 subnet?",
    "options": [
      "32768",
      "32767",
      "65534",
      "32766"
    ],
    "correct": [
      3
    ],
    "explanation": "There are 32768 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-273",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /17 network?",
    "options": [
      "0.0.63.255",
      "0.0.31.255",
      "0.0.127.255",
      "0.0.255.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-274",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.170.170/17?",
    "options": [
      "10.40.255.255",
      "10.40.128.0",
      "10.40.128.1",
      "10.41.0.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 32768 addresses, from 10.40.128.0 through 10.40.255.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-275",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.170.170/17?",
    "options": [
      "10.40.255.255",
      "10.40.128.0",
      "10.41.0.0",
      "10.40.255.254"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-276",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.170.170/17?",
    "options": [
      "10.40.255.255",
      "10.41.0.0",
      "10.40.128.0",
      "10.40.255.254"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-277",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.42.170/17?",
    "options": [
      "10.42.128.0",
      "10.42.127.255",
      "10.42.0.0",
      "10.42.0.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 32768 addresses, from 10.42.0.0 through 10.42.127.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-278",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.42.170/17?",
    "options": [
      "10.42.127.254",
      "10.42.127.255",
      "10.42.0.0",
      "10.42.128.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-279",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.42.170/17?",
    "options": [
      "10.42.127.254",
      "10.42.127.255",
      "10.42.128.0",
      "10.42.0.0"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-280",
    "topic": "fundamentals",
    "question": "What is the network address of 10.43.170.170/17?",
    "options": [
      "10.43.128.0",
      "10.43.128.1",
      "10.44.0.0",
      "10.43.255.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 32768 addresses, from 10.43.128.0 through 10.43.255.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-281",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.43.170.170/17?",
    "options": [
      "10.43.128.0",
      "10.44.0.0",
      "10.43.255.254",
      "10.43.255.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-282",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.43.170.170/17?",
    "options": [
      "10.44.0.0",
      "10.43.128.0",
      "10.43.255.254",
      "10.43.255.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-283",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /18?",
    "options": [
      "255.255.240.0",
      "255.255.192.0",
      "255.255.128.0",
      "255.255.224.0"
    ],
    "correct": [
      1
    ],
    "explanation": "A /18 mask has 18 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-284",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /18 IPv4 subnet?",
    "options": [
      "16382",
      "16384",
      "16383",
      "32766"
    ],
    "correct": [
      0
    ],
    "explanation": "There are 16384 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-285",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /18 network?",
    "options": [
      "0.0.127.255",
      "0.0.31.255",
      "0.0.15.255",
      "0.0.63.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-286",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.85.85/18?",
    "options": [
      "10.40.128.0",
      "10.40.127.255",
      "10.40.64.0",
      "10.40.64.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 16384 addresses, from 10.40.64.0 through 10.40.127.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-287",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.85.85/18?",
    "options": [
      "10.40.127.254",
      "10.40.127.255",
      "10.40.64.0",
      "10.40.128.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-288",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.85.85/18?",
    "options": [
      "10.40.127.254",
      "10.40.127.255",
      "10.40.128.0",
      "10.40.64.0"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-289",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.149.85/18?",
    "options": [
      "10.41.128.1",
      "10.41.192.0",
      "10.41.191.255",
      "10.41.128.0"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 16384 addresses, from 10.41.128.0 through 10.41.191.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-290",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.149.85/18?",
    "options": [
      "10.41.128.0",
      "10.41.192.0",
      "10.41.191.254",
      "10.41.191.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-291",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.149.85/18?",
    "options": [
      "10.41.192.0",
      "10.41.128.0",
      "10.41.191.254",
      "10.41.191.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-292",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.213.85/18?",
    "options": [
      "10.42.255.255",
      "10.42.192.0",
      "10.42.192.1",
      "10.43.0.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 16384 addresses, from 10.42.192.0 through 10.42.255.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-293",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.213.85/18?",
    "options": [
      "10.42.255.255",
      "10.42.192.0",
      "10.43.0.0",
      "10.42.255.254"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-294",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.213.85/18?",
    "options": [
      "10.42.255.255",
      "10.43.0.0",
      "10.42.192.0",
      "10.42.255.254"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-295",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /19?",
    "options": [
      "255.255.240.0",
      "255.255.248.0",
      "255.255.224.0",
      "255.255.192.0"
    ],
    "correct": [
      2
    ],
    "explanation": "A /19 mask has 19 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-296",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /19 IPv4 subnet?",
    "options": [
      "16382",
      "8190",
      "8192",
      "8191"
    ],
    "correct": [
      1
    ],
    "explanation": "There are 8192 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-297",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /19 network?",
    "options": [
      "0.0.31.255",
      "0.0.63.255",
      "0.0.15.255",
      "0.0.7.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-298",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.42.170/19?",
    "options": [
      "10.40.32.1",
      "10.40.64.0",
      "10.40.63.255",
      "10.40.32.0"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 8192 addresses, from 10.40.32.0 through 10.40.63.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-299",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.42.170/19?",
    "options": [
      "10.40.64.0",
      "10.40.63.254",
      "10.40.63.255",
      "10.40.32.0"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-300",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.42.170/19?",
    "options": [
      "10.40.63.255",
      "10.40.64.0",
      "10.40.32.0",
      "10.40.63.254"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-301",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.74.170/19?",
    "options": [
      "10.41.96.0",
      "10.41.95.255",
      "10.41.64.0",
      "10.41.64.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 8192 addresses, from 10.41.64.0 through 10.41.95.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-302",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.74.170/19?",
    "options": [
      "10.41.95.254",
      "10.41.95.255",
      "10.41.64.0",
      "10.41.96.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-303",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.74.170/19?",
    "options": [
      "10.41.95.254",
      "10.41.95.255",
      "10.41.96.0",
      "10.41.64.0"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-304",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.106.170/19?",
    "options": [
      "10.42.96.1",
      "10.42.128.0",
      "10.42.127.255",
      "10.42.96.0"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 8192 addresses, from 10.42.96.0 through 10.42.127.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-305",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.106.170/19?",
    "options": [
      "10.42.128.0",
      "10.42.127.254",
      "10.42.127.255",
      "10.42.96.0"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-306",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.106.170/19?",
    "options": [
      "10.42.96.0",
      "10.42.127.254",
      "10.42.127.255",
      "10.42.128.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-307",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /20?",
    "options": [
      "255.255.240.0",
      "255.255.224.0",
      "255.255.248.0",
      "255.255.252.0"
    ],
    "correct": [
      0
    ],
    "explanation": "A /20 mask has 20 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-308",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /20 IPv4 subnet?",
    "options": [
      "4096",
      "4095",
      "8190",
      "4094"
    ],
    "correct": [
      3
    ],
    "explanation": "There are 4096 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-309",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /20 network?",
    "options": [
      "0.0.7.255",
      "0.0.3.255",
      "0.0.15.255",
      "0.0.31.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-310",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.21.85/20?",
    "options": [
      "10.40.32.0",
      "10.40.31.255",
      "10.40.16.0",
      "10.40.16.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 4096 addresses, from 10.40.16.0 through 10.40.31.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-311",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.21.85/20?",
    "options": [
      "10.40.31.254",
      "10.40.31.255",
      "10.40.16.0",
      "10.40.32.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-312",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.21.85/20?",
    "options": [
      "10.40.31.254",
      "10.40.31.255",
      "10.40.32.0",
      "10.40.16.0"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-313",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.37.85/20?",
    "options": [
      "10.41.32.1",
      "10.41.48.0",
      "10.41.47.255",
      "10.41.32.0"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 4096 addresses, from 10.41.32.0 through 10.41.47.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-314",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.37.85/20?",
    "options": [
      "10.41.48.0",
      "10.41.47.254",
      "10.41.47.255",
      "10.41.32.0"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-315",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.37.85/20?",
    "options": [
      "10.41.32.0",
      "10.41.47.254",
      "10.41.47.255",
      "10.41.48.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-316",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.53.85/20?",
    "options": [
      "10.42.48.0",
      "10.42.48.1",
      "10.42.64.0",
      "10.42.63.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 4096 addresses, from 10.42.48.0 through 10.42.63.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-317",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.53.85/20?",
    "options": [
      "10.42.48.0",
      "10.42.64.0",
      "10.42.63.254",
      "10.42.63.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-318",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.53.85/20?",
    "options": [
      "10.42.64.0",
      "10.42.48.0",
      "10.42.63.254",
      "10.42.63.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-319",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /21?",
    "options": [
      "255.255.254.0",
      "255.255.248.0",
      "255.255.240.0",
      "255.255.252.0"
    ],
    "correct": [
      1
    ],
    "explanation": "A /21 mask has 21 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-320",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /21 IPv4 subnet?",
    "options": [
      "4094",
      "2046",
      "2048",
      "2047"
    ],
    "correct": [
      1
    ],
    "explanation": "There are 2048 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-321",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /21 network?",
    "options": [
      "0.0.7.255",
      "0.0.15.255",
      "0.0.3.255",
      "0.0.1.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-322",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.10.170/21?",
    "options": [
      "10.40.8.1",
      "10.40.16.0",
      "10.40.15.255",
      "10.40.8.0"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 2048 addresses, from 10.40.8.0 through 10.40.15.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-323",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.10.170/21?",
    "options": [
      "10.40.16.0",
      "10.40.15.254",
      "10.40.15.255",
      "10.40.8.0"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-324",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.10.170/21?",
    "options": [
      "10.40.8.0",
      "10.40.15.254",
      "10.40.15.255",
      "10.40.16.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-325",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.18.170/21?",
    "options": [
      "10.41.16.0",
      "10.41.16.1",
      "10.41.24.0",
      "10.41.23.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 2048 addresses, from 10.41.16.0 through 10.41.23.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-326",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.18.170/21?",
    "options": [
      "10.41.16.0",
      "10.41.24.0",
      "10.41.23.254",
      "10.41.23.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-327",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.18.170/21?",
    "options": [
      "10.41.24.0",
      "10.41.16.0",
      "10.41.23.254",
      "10.41.23.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-328",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.26.170/21?",
    "options": [
      "10.42.31.255",
      "10.42.24.0",
      "10.42.24.1",
      "10.42.32.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 2048 addresses, from 10.42.24.0 through 10.42.31.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-329",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.26.170/21?",
    "options": [
      "10.42.31.255",
      "10.42.24.0",
      "10.42.32.0",
      "10.42.31.254"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-330",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.26.170/21?",
    "options": [
      "10.42.31.254",
      "10.42.31.255",
      "10.42.32.0",
      "10.42.24.0"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-331",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /22?",
    "options": [
      "255.255.248.0",
      "255.255.254.0",
      "255.255.255.0",
      "255.255.252.0"
    ],
    "correct": [
      3
    ],
    "explanation": "A /22 mask has 22 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-332",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /22 IPv4 subnet?",
    "options": [
      "1023",
      "2046",
      "1022",
      "1024"
    ],
    "correct": [
      2
    ],
    "explanation": "There are 1024 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-333",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /22 network?",
    "options": [
      "0.0.0.255",
      "0.0.3.255",
      "0.0.7.255",
      "0.0.1.255"
    ],
    "correct": [
      1
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-334",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.5.85/22?",
    "options": [
      "10.40.4.0",
      "10.40.4.1",
      "10.40.8.0",
      "10.40.7.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 1024 addresses, from 10.40.4.0 through 10.40.7.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-335",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.5.85/22?",
    "options": [
      "10.40.4.0",
      "10.40.8.0",
      "10.40.7.254",
      "10.40.7.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-336",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.5.85/22?",
    "options": [
      "10.40.8.0",
      "10.40.4.0",
      "10.40.7.254",
      "10.40.7.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-337",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.9.85/22?",
    "options": [
      "10.41.11.255",
      "10.41.8.0",
      "10.41.8.1",
      "10.41.12.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 1024 addresses, from 10.41.8.0 through 10.41.11.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-338",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.9.85/22?",
    "options": [
      "10.41.11.255",
      "10.41.8.0",
      "10.41.12.0",
      "10.41.11.254"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-339",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.9.85/22?",
    "options": [
      "10.41.11.255",
      "10.41.12.0",
      "10.41.8.0",
      "10.41.11.254"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-340",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.13.85/22?",
    "options": [
      "10.42.12.1",
      "10.42.16.0",
      "10.42.15.255",
      "10.42.12.0"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 1024 addresses, from 10.42.12.0 through 10.42.15.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-341",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.13.85/22?",
    "options": [
      "10.42.16.0",
      "10.42.15.254",
      "10.42.15.255",
      "10.42.12.0"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-342",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.13.85/22?",
    "options": [
      "10.42.12.0",
      "10.42.15.254",
      "10.42.15.255",
      "10.42.16.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-343",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /23?",
    "options": [
      "255.255.254.0",
      "255.255.252.0",
      "255.255.255.0",
      "255.255.255.128"
    ],
    "correct": [
      0
    ],
    "explanation": "A /23 mask has 23 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-344",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /23 IPv4 subnet?",
    "options": [
      "512",
      "511",
      "1022",
      "510"
    ],
    "correct": [
      3
    ],
    "explanation": "There are 512 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-345",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /23 network?",
    "options": [
      "0.0.0.255",
      "0.0.0.127",
      "0.0.1.255",
      "0.0.3.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-346",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.2.170/23?",
    "options": [
      "10.40.3.255",
      "10.40.2.0",
      "10.40.2.1",
      "10.40.4.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 512 addresses, from 10.40.2.0 through 10.40.3.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-347",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.2.170/23?",
    "options": [
      "10.40.3.255",
      "10.40.2.0",
      "10.40.4.0",
      "10.40.3.254"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-348",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.2.170/23?",
    "options": [
      "10.40.3.255",
      "10.40.4.0",
      "10.40.2.0",
      "10.40.3.254"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-349",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.4.170/23?",
    "options": [
      "10.41.6.0",
      "10.41.5.255",
      "10.41.4.0",
      "10.41.4.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 512 addresses, from 10.41.4.0 through 10.41.5.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-350",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.4.170/23?",
    "options": [
      "10.41.6.0",
      "10.41.5.254",
      "10.41.5.255",
      "10.41.4.0"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-351",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.4.170/23?",
    "options": [
      "10.41.4.0",
      "10.41.5.254",
      "10.41.5.255",
      "10.41.6.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-352",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.6.170/23?",
    "options": [
      "10.42.6.0",
      "10.42.6.1",
      "10.42.8.0",
      "10.42.7.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 512 addresses, from 10.42.6.0 through 10.42.7.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-353",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.6.170/23?",
    "options": [
      "10.42.6.0",
      "10.42.8.0",
      "10.42.7.254",
      "10.42.7.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-354",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.6.170/23?",
    "options": [
      "10.42.8.0",
      "10.42.6.0",
      "10.42.7.254",
      "10.42.7.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-355",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /24?",
    "options": [
      "255.255.255.192",
      "255.255.255.0",
      "255.255.254.0",
      "255.255.255.128"
    ],
    "correct": [
      1
    ],
    "explanation": "A /24 mask has 24 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-356",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /24 IPv4 subnet?",
    "options": [
      "254",
      "256",
      "255",
      "510"
    ],
    "correct": [
      0
    ],
    "explanation": "There are 256 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-357",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /24 network?",
    "options": [
      "0.0.1.255",
      "0.0.0.127",
      "0.0.0.63",
      "0.0.0.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-358",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.1.85/24?",
    "options": [
      "10.40.2.0",
      "10.40.1.255",
      "10.40.1.0",
      "10.40.1.1"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 256 addresses, from 10.40.1.0 through 10.40.1.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-359",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.1.85/24?",
    "options": [
      "10.40.1.254",
      "10.40.1.255",
      "10.40.1.0",
      "10.40.2.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-360",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.1.85/24?",
    "options": [
      "10.40.1.0",
      "10.40.1.254",
      "10.40.1.255",
      "10.40.2.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-361",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.2.85/24?",
    "options": [
      "10.41.2.0",
      "10.41.2.1",
      "10.41.3.0",
      "10.41.2.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 256 addresses, from 10.41.2.0 through 10.41.2.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-362",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.2.85/24?",
    "options": [
      "10.41.2.0",
      "10.41.3.0",
      "10.41.2.254",
      "10.41.2.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-363",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.2.85/24?",
    "options": [
      "10.41.3.0",
      "10.41.2.0",
      "10.41.2.254",
      "10.41.2.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-364",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.3.85/24?",
    "options": [
      "10.42.3.255",
      "10.42.3.0",
      "10.42.3.1",
      "10.42.4.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 256 addresses, from 10.42.3.0 through 10.42.3.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-365",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.3.85/24?",
    "options": [
      "10.42.3.255",
      "10.42.3.0",
      "10.42.4.0",
      "10.42.3.254"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-366",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.3.85/24?",
    "options": [
      "10.42.3.255",
      "10.42.4.0",
      "10.42.3.0",
      "10.42.3.254"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-367",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /25?",
    "options": [
      "255.255.255.192",
      "255.255.255.224",
      "255.255.255.128",
      "255.255.255.0"
    ],
    "correct": [
      2
    ],
    "explanation": "A /25 mask has 25 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-368",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /25 IPv4 subnet?",
    "options": [
      "254",
      "126",
      "128",
      "127"
    ],
    "correct": [
      1
    ],
    "explanation": "There are 128 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-369",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /25 network?",
    "options": [
      "0.0.0.127",
      "0.0.0.255",
      "0.0.0.63",
      "0.0.0.31"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-370",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.0.170/25?",
    "options": [
      "10.40.0.128",
      "10.40.0.129",
      "10.40.1.0",
      "10.40.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 128 addresses, from 10.40.0.128 through 10.40.0.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-371",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.0.170/25?",
    "options": [
      "10.40.0.128",
      "10.40.1.0",
      "10.40.0.254",
      "10.40.0.255"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-372",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.0.170/25?",
    "options": [
      "10.40.1.0",
      "10.40.0.128",
      "10.40.0.254",
      "10.40.0.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-373",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.1.42/25?",
    "options": [
      "10.41.1.127",
      "10.41.1.0",
      "10.41.1.1",
      "10.41.1.128"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 128 addresses, from 10.41.1.0 through 10.41.1.127.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-374",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.1.42/25?",
    "options": [
      "10.41.1.127",
      "10.41.1.0",
      "10.41.1.128",
      "10.41.1.126"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-375",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.1.42/25?",
    "options": [
      "10.41.1.127",
      "10.41.1.128",
      "10.41.1.0",
      "10.41.1.126"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-376",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.1.170/25?",
    "options": [
      "10.42.2.0",
      "10.42.1.255",
      "10.42.1.128",
      "10.42.1.129"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 128 addresses, from 10.42.1.128 through 10.42.1.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-377",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.1.170/25?",
    "options": [
      "10.42.1.254",
      "10.42.1.255",
      "10.42.1.128",
      "10.42.2.0"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-378",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.1.170/25?",
    "options": [
      "10.42.1.254",
      "10.42.1.255",
      "10.42.2.0",
      "10.42.1.128"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-379",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /26?",
    "options": [
      "255.255.255.128",
      "255.255.255.224",
      "255.255.255.240",
      "255.255.255.192"
    ],
    "correct": [
      3
    ],
    "explanation": "A /26 mask has 26 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-380",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /26 IPv4 subnet?",
    "options": [
      "64",
      "63",
      "126",
      "62"
    ],
    "correct": [
      3
    ],
    "explanation": "There are 64 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-381",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /26 network?",
    "options": [
      "0.0.0.31",
      "0.0.0.15",
      "0.0.0.63",
      "0.0.0.127"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-382",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.0.85/26?",
    "options": [
      "10.40.0.127",
      "10.40.0.64",
      "10.40.0.65",
      "10.40.0.128"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 64 addresses, from 10.40.0.64 through 10.40.0.127.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-383",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.0.85/26?",
    "options": [
      "10.40.0.127",
      "10.40.0.64",
      "10.40.0.128",
      "10.40.0.126"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-384",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.0.85/26?",
    "options": [
      "10.40.0.127",
      "10.40.0.128",
      "10.40.0.64",
      "10.40.0.126"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-385",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.0.149/26?",
    "options": [
      "10.41.0.192",
      "10.41.0.191",
      "10.41.0.128",
      "10.41.0.129"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 64 addresses, from 10.41.0.128 through 10.41.0.191.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-386",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.0.149/26?",
    "options": [
      "10.41.0.190",
      "10.41.0.191",
      "10.41.0.128",
      "10.41.0.192"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-387",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.0.149/26?",
    "options": [
      "10.41.0.190",
      "10.41.0.191",
      "10.41.0.192",
      "10.41.0.128"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-388",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.0.213/26?",
    "options": [
      "10.42.0.193",
      "10.42.1.0",
      "10.42.0.255",
      "10.42.0.192"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 64 addresses, from 10.42.0.192 through 10.42.0.255.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-389",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.0.213/26?",
    "options": [
      "10.42.1.0",
      "10.42.0.254",
      "10.42.0.255",
      "10.42.0.192"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-390",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.0.213/26?",
    "options": [
      "10.42.1.0",
      "10.42.0.192",
      "10.42.0.254",
      "10.42.0.255"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-391",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /27?",
    "options": [
      "255.255.255.248",
      "255.255.255.224",
      "255.255.255.192",
      "255.255.255.240"
    ],
    "correct": [
      1
    ],
    "explanation": "A /27 mask has 27 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-392",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /27 IPv4 subnet?",
    "options": [
      "30",
      "32",
      "31",
      "62"
    ],
    "correct": [
      0
    ],
    "explanation": "There are 32 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-393",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /27 network?",
    "options": [
      "0.0.0.63",
      "0.0.0.15",
      "0.0.0.7",
      "0.0.0.31"
    ],
    "correct": [
      3
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-394",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.0.42/27?",
    "options": [
      "10.40.0.64",
      "10.40.0.63",
      "10.40.0.32",
      "10.40.0.33"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 32 addresses, from 10.40.0.32 through 10.40.0.63.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-395",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.0.42/27?",
    "options": [
      "10.40.0.62",
      "10.40.0.63",
      "10.40.0.32",
      "10.40.0.64"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-396",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.0.42/27?",
    "options": [
      "10.40.0.62",
      "10.40.0.63",
      "10.40.0.64",
      "10.40.0.32"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-397",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.0.74/27?",
    "options": [
      "10.41.0.65",
      "10.41.0.96",
      "10.41.0.95",
      "10.41.0.64"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 32 addresses, from 10.41.0.64 through 10.41.0.95.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-398",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.0.74/27?",
    "options": [
      "10.41.0.96",
      "10.41.0.94",
      "10.41.0.95",
      "10.41.0.64"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-399",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.0.74/27?",
    "options": [
      "10.41.0.64",
      "10.41.0.94",
      "10.41.0.95",
      "10.41.0.96"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-400",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.0.106/27?",
    "options": [
      "10.42.0.128",
      "10.42.0.127",
      "10.42.0.96",
      "10.42.0.97"
    ],
    "correct": [
      2
    ],
    "explanation": "The block has 32 addresses, from 10.42.0.96 through 10.42.0.127.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-401",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.0.106/27?",
    "options": [
      "10.42.0.126",
      "10.42.0.127",
      "10.42.0.96",
      "10.42.0.128"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-402",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.0.106/27?",
    "options": [
      "10.42.0.126",
      "10.42.0.127",
      "10.42.0.128",
      "10.42.0.96"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-403",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /28?",
    "options": [
      "255.255.255.224",
      "255.255.255.248",
      "255.255.255.252",
      "255.255.255.240"
    ],
    "correct": [
      3
    ],
    "explanation": "A /28 mask has 28 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-404",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /28 IPv4 subnet?",
    "options": [
      "15",
      "30",
      "14",
      "16"
    ],
    "correct": [
      2
    ],
    "explanation": "There are 16 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-405",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /28 network?",
    "options": [
      "0.0.0.3",
      "0.0.0.15",
      "0.0.0.31",
      "0.0.0.7"
    ],
    "correct": [
      1
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-406",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.0.21/28?",
    "options": [
      "10.40.0.16",
      "10.40.0.17",
      "10.40.0.32",
      "10.40.0.31"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 16 addresses, from 10.40.0.16 through 10.40.0.31.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-407",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.0.21/28?",
    "options": [
      "10.40.0.16",
      "10.40.0.32",
      "10.40.0.30",
      "10.40.0.31"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-408",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.0.21/28?",
    "options": [
      "10.40.0.32",
      "10.40.0.16",
      "10.40.0.30",
      "10.40.0.31"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-409",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.0.37/28?",
    "options": [
      "10.41.0.47",
      "10.41.0.32",
      "10.41.0.33",
      "10.41.0.48"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 16 addresses, from 10.41.0.32 through 10.41.0.47.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-410",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.0.37/28?",
    "options": [
      "10.41.0.46",
      "10.41.0.47",
      "10.41.0.32",
      "10.41.0.48"
    ],
    "correct": [
      1
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-411",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.0.37/28?",
    "options": [
      "10.41.0.46",
      "10.41.0.47",
      "10.41.0.48",
      "10.41.0.32"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-412",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.0.53/28?",
    "options": [
      "10.42.0.49",
      "10.42.0.64",
      "10.42.0.63",
      "10.42.0.48"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 16 addresses, from 10.42.0.48 through 10.42.0.63.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-413",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.0.53/28?",
    "options": [
      "10.42.0.64",
      "10.42.0.62",
      "10.42.0.63",
      "10.42.0.48"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-414",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.0.53/28?",
    "options": [
      "10.42.0.48",
      "10.42.0.62",
      "10.42.0.63",
      "10.42.0.64"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-415",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /29?",
    "options": [
      "255.255.255.248",
      "255.255.255.240",
      "255.255.255.252",
      "255.255.255.254"
    ],
    "correct": [
      0
    ],
    "explanation": "A /29 mask has 29 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-416",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /29 IPv4 subnet?",
    "options": [
      "8",
      "7",
      "14",
      "6"
    ],
    "correct": [
      3
    ],
    "explanation": "There are 8 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-417",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /29 network?",
    "options": [
      "0.0.0.3",
      "0.0.0.1",
      "0.0.0.7",
      "0.0.0.15"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-418",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.0.10/29?",
    "options": [
      "10.40.0.15",
      "10.40.0.8",
      "10.40.0.9",
      "10.40.0.16"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 8 addresses, from 10.40.0.8 through 10.40.0.15.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-419",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.0.10/29?",
    "options": [
      "10.40.0.15",
      "10.40.0.8",
      "10.40.0.16",
      "10.40.0.14"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-420",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.0.10/29?",
    "options": [
      "10.40.0.14",
      "10.40.0.15",
      "10.40.0.16",
      "10.40.0.8"
    ],
    "correct": [
      0
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-421",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.0.18/29?",
    "options": [
      "10.41.0.17",
      "10.41.0.24",
      "10.41.0.23",
      "10.41.0.16"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 8 addresses, from 10.41.0.16 through 10.41.0.23.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-422",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.0.18/29?",
    "options": [
      "10.41.0.24",
      "10.41.0.22",
      "10.41.0.23",
      "10.41.0.16"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-423",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.0.18/29?",
    "options": [
      "10.41.0.16",
      "10.41.0.22",
      "10.41.0.23",
      "10.41.0.24"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-424",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.0.26/29?",
    "options": [
      "10.42.0.24",
      "10.42.0.25",
      "10.42.0.32",
      "10.42.0.31"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 8 addresses, from 10.42.0.24 through 10.42.0.31.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-425",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.0.26/29?",
    "options": [
      "10.42.0.24",
      "10.42.0.32",
      "10.42.0.30",
      "10.42.0.31"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-426",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.0.26/29?",
    "options": [
      "10.42.0.32",
      "10.42.0.24",
      "10.42.0.30",
      "10.42.0.31"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-427",
    "topic": "fundamentals",
    "question": "Which subnet mask corresponds to /30?",
    "options": [
      "255.255.255.255",
      "255.255.255.252",
      "255.255.255.248",
      "255.255.255.254"
    ],
    "correct": [
      1
    ],
    "explanation": "A /30 mask has 30 leading one bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-428",
    "topic": "fundamentals",
    "question": "How many usable host addresses are in a conventional /30 IPv4 subnet?",
    "options": [
      "2",
      "4",
      "3",
      "6"
    ],
    "correct": [
      0
    ],
    "explanation": "There are 4 total addresses; subtract network and broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-429",
    "topic": "security",
    "question": "Which wildcard mask matches an IPv4 /30 network?",
    "options": [
      "0.0.0.7",
      "0.0.0.1",
      "0.0.0.0",
      "0.0.0.3"
    ],
    "correct": [
      3
    ],
    "explanation": "The wildcard is the bitwise inverse of the subnet mask.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-430",
    "topic": "fundamentals",
    "question": "What is the network address of 10.40.0.5/30?",
    "options": [
      "10.40.0.5",
      "10.40.0.8",
      "10.40.0.7",
      "10.40.0.4"
    ],
    "correct": [
      3
    ],
    "explanation": "The block has 4 addresses, from 10.40.0.4 through 10.40.0.7.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-431",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.40.0.5/30?",
    "options": [
      "10.40.0.8",
      "10.40.0.6",
      "10.40.0.7",
      "10.40.0.4"
    ],
    "correct": [
      2
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-432",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.40.0.5/30?",
    "options": [
      "10.40.0.4",
      "10.40.0.6",
      "10.40.0.7",
      "10.40.0.8"
    ],
    "correct": [
      1
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-433",
    "topic": "fundamentals",
    "question": "What is the network address of 10.41.0.9/30?",
    "options": [
      "10.41.0.8",
      "10.41.0.9",
      "10.41.0.12",
      "10.41.0.11"
    ],
    "correct": [
      0
    ],
    "explanation": "The block has 4 addresses, from 10.41.0.8 through 10.41.0.11.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-434",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.41.0.9/30?",
    "options": [
      "10.41.0.8",
      "10.41.0.12",
      "10.41.0.10",
      "10.41.0.11"
    ],
    "correct": [
      3
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-435",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.41.0.9/30?",
    "options": [
      "10.41.0.12",
      "10.41.0.8",
      "10.41.0.10",
      "10.41.0.11"
    ],
    "correct": [
      2
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-436",
    "topic": "fundamentals",
    "question": "What is the network address of 10.42.0.13/30?",
    "options": [
      "10.42.0.15",
      "10.42.0.12",
      "10.42.0.13",
      "10.42.0.16"
    ],
    "correct": [
      1
    ],
    "explanation": "The block has 4 addresses, from 10.42.0.12 through 10.42.0.15.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-437",
    "topic": "fundamentals",
    "question": "What is the broadcast address of 10.42.0.13/30?",
    "options": [
      "10.42.0.15",
      "10.42.0.12",
      "10.42.0.16",
      "10.42.0.14"
    ],
    "correct": [
      0
    ],
    "explanation": "The broadcast address is the last address in the block.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-438",
    "topic": "fundamentals",
    "question": "What is the highest usable host in the subnet containing 10.42.0.13/30?",
    "options": [
      "10.42.0.15",
      "10.42.0.16",
      "10.42.0.12",
      "10.42.0.14"
    ],
    "correct": [
      3
    ],
    "explanation": "The highest conventional usable address is one less than broadcast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-439",
    "topic": "connectivity",
    "question": "R1 has 10.11.0.0/16 via A, 10.11.21.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.11.21.77?",
    "options": [
      "C",
      "D",
      "B",
      "A"
    ],
    "correct": [
      2
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-440",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 11 and 16; path B has link costs 14 and 11. For equal route types to the same prefix, which path wins?",
    "options": [
      "Both equal",
      "Neither",
      "Path B",
      "Path A"
    ],
    "correct": [
      2
    ],
    "explanation": "Path A costs 27; path B costs 25. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-441",
    "topic": "connectivity",
    "question": "R1 has 10.12.0.0/16 via A, 10.12.22.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.12.22.77?",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-442",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 12 and 17; path B has link costs 15 and 12. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path B",
      "Path A",
      "Both equal",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Path A costs 29; path B costs 27. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-443",
    "topic": "connectivity",
    "question": "R1 has 10.13.0.0/16 via A, 10.13.23.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.13.23.77?",
    "options": [
      "A",
      "C",
      "D",
      "B"
    ],
    "correct": [
      3
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-444",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 13 and 18; path B has link costs 16 and 13. For equal route types to the same prefix, which path wins?",
    "options": [
      "Both equal",
      "Neither",
      "Path B",
      "Path A"
    ],
    "correct": [
      2
    ],
    "explanation": "Path A costs 31; path B costs 29. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-445",
    "topic": "connectivity",
    "question": "R1 has 10.14.0.0/16 via A, 10.14.24.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.14.24.77?",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-446",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 14 and 19; path B has link costs 17 and 14. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path B",
      "Path A",
      "Both equal",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Path A costs 33; path B costs 31. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-447",
    "topic": "connectivity",
    "question": "R1 has 10.15.0.0/16 via A, 10.15.25.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.15.25.77?",
    "options": [
      "A",
      "C",
      "D",
      "B"
    ],
    "correct": [
      3
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-448",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 15 and 20; path B has link costs 18 and 15. For equal route types to the same prefix, which path wins?",
    "options": [
      "Both equal",
      "Neither",
      "Path B",
      "Path A"
    ],
    "correct": [
      2
    ],
    "explanation": "Path A costs 35; path B costs 33. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-449",
    "topic": "connectivity",
    "question": "R1 has 10.16.0.0/16 via A, 10.16.26.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.16.26.77?",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-450",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 16 and 21; path B has link costs 19 and 16. For equal route types to the same prefix, which path wins?",
    "options": [
      "Neither",
      "Path B",
      "Path A",
      "Both equal"
    ],
    "correct": [
      1
    ],
    "explanation": "Path A costs 37; path B costs 35. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-451",
    "topic": "connectivity",
    "question": "R1 has 10.17.0.0/16 via A, 10.17.27.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.17.27.77?",
    "options": [
      "B",
      "A",
      "C",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-452",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 17 and 22; path B has link costs 20 and 17. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path A",
      "Both equal",
      "Neither",
      "Path B"
    ],
    "correct": [
      3
    ],
    "explanation": "Path A costs 39; path B costs 37. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-453",
    "topic": "connectivity",
    "question": "R1 has 10.18.0.0/16 via A, 10.18.28.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.18.28.77?",
    "options": [
      "C",
      "D",
      "B",
      "A"
    ],
    "correct": [
      2
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-454",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 18 and 23; path B has link costs 21 and 18. For equal route types to the same prefix, which path wins?",
    "options": [
      "Neither",
      "Path B",
      "Path A",
      "Both equal"
    ],
    "correct": [
      1
    ],
    "explanation": "Path A costs 41; path B costs 39. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-455",
    "topic": "connectivity",
    "question": "R1 has 10.19.0.0/16 via A, 10.19.29.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.19.29.77?",
    "options": [
      "B",
      "A",
      "C",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-456",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 19 and 24; path B has link costs 22 and 19. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path A",
      "Both equal",
      "Neither",
      "Path B"
    ],
    "correct": [
      3
    ],
    "explanation": "Path A costs 43; path B costs 41. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-457",
    "topic": "connectivity",
    "question": "R1 has 10.20.0.0/16 via A, 10.20.30.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.20.30.77?",
    "options": [
      "C",
      "D",
      "B",
      "A"
    ],
    "correct": [
      2
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-458",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 20 and 25; path B has link costs 23 and 20. For equal route types to the same prefix, which path wins?",
    "options": [
      "Neither",
      "Path B",
      "Path A",
      "Both equal"
    ],
    "correct": [
      1
    ],
    "explanation": "Path A costs 45; path B costs 43. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-459",
    "topic": "connectivity",
    "question": "R1 has 10.21.0.0/16 via A, 10.21.31.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.21.31.77?",
    "options": [
      "B",
      "A",
      "C",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-460",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 21 and 26; path B has link costs 24 and 21. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path B",
      "Path A",
      "Both equal",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Path A costs 47; path B costs 45. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-461",
    "topic": "connectivity",
    "question": "R1 has 10.22.0.0/16 via A, 10.22.32.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.22.32.77?",
    "options": [
      "A",
      "C",
      "D",
      "B"
    ],
    "correct": [
      3
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-462",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 22 and 27; path B has link costs 25 and 22. For equal route types to the same prefix, which path wins?",
    "options": [
      "Both equal",
      "Neither",
      "Path B",
      "Path A"
    ],
    "correct": [
      2
    ],
    "explanation": "Path A costs 49; path B costs 47. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-463",
    "topic": "connectivity",
    "question": "R1 has 10.23.0.0/16 via A, 10.23.33.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.23.33.77?",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-464",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 23 and 28; path B has link costs 26 and 23. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path B",
      "Path A",
      "Both equal",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Path A costs 51; path B costs 49. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-465",
    "topic": "connectivity",
    "question": "R1 has 10.24.0.0/16 via A, 10.24.34.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.24.34.77?",
    "options": [
      "A",
      "C",
      "D",
      "B"
    ],
    "correct": [
      3
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-466",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 24 and 29; path B has link costs 27 and 24. For equal route types to the same prefix, which path wins?",
    "options": [
      "Both equal",
      "Neither",
      "Path B",
      "Path A"
    ],
    "correct": [
      2
    ],
    "explanation": "Path A costs 53; path B costs 51. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-467",
    "topic": "connectivity",
    "question": "R1 has 10.25.0.0/16 via A, 10.25.35.0/24 via B, 10.0.0.0/8 via C and 0.0.0.0/0 via D. Which next hop is used for 10.25.35.77?",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "The /24 is the longest matching installed prefix.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-468",
    "topic": "connectivity",
    "question": "OSPF path A has link costs 25 and 30; path B has link costs 28 and 25. For equal route types to the same prefix, which path wins?",
    "options": [
      "Path B",
      "Path A",
      "Both equal",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Path A costs 55; path B costs 53. Lower cost wins.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-469",
    "topic": "fundamentals",
    "question": "A LAN requires 2 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/31",
      "/32",
      "/29",
      "/30"
    ],
    "correct": [
      3
    ],
    "explanation": "/30 provides 2 usable addresses, while the next longer prefix provides 0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-470",
    "topic": "fundamentals",
    "question": "A LAN requires 6 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/30",
      "/31",
      "/28",
      "/29"
    ],
    "correct": [
      3
    ],
    "explanation": "/29 provides 6 usable addresses, while the next longer prefix provides 2.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-471",
    "topic": "fundamentals",
    "question": "A LAN requires 14 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/30",
      "/27",
      "/28",
      "/29"
    ],
    "correct": [
      2
    ],
    "explanation": "/28 provides 14 usable addresses, while the next longer prefix provides 6.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-472",
    "topic": "fundamentals",
    "question": "A LAN requires 30 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/26",
      "/27",
      "/28",
      "/29"
    ],
    "correct": [
      1
    ],
    "explanation": "/27 provides 30 usable addresses, while the next longer prefix provides 14.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-473",
    "topic": "fundamentals",
    "question": "A LAN requires 62 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/26",
      "/27",
      "/28",
      "/25"
    ],
    "correct": [
      0
    ],
    "explanation": "/26 provides 62 usable addresses, while the next longer prefix provides 30.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-474",
    "topic": "fundamentals",
    "question": "A LAN requires 126 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/26",
      "/27",
      "/24",
      "/25"
    ],
    "correct": [
      3
    ],
    "explanation": "/25 provides 126 usable addresses, while the next longer prefix provides 62.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-475",
    "topic": "fundamentals",
    "question": "A LAN requires 254 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/26",
      "/23",
      "/24",
      "/25"
    ],
    "correct": [
      2
    ],
    "explanation": "/24 provides 254 usable addresses, while the next longer prefix provides 126.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-476",
    "topic": "fundamentals",
    "question": "A LAN requires 510 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/22",
      "/23",
      "/24",
      "/25"
    ],
    "correct": [
      1
    ],
    "explanation": "/23 provides 510 usable addresses, while the next longer prefix provides 254.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-477",
    "topic": "fundamentals",
    "question": "A LAN requires 1022 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/22",
      "/23",
      "/24",
      "/21"
    ],
    "correct": [
      0
    ],
    "explanation": "/22 provides 1022 usable addresses, while the next longer prefix provides 510.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-478",
    "topic": "fundamentals",
    "question": "A LAN requires 2046 usable IPv4 host addresses. What is the longest conventional prefix that accommodates them?",
    "options": [
      "/22",
      "/23",
      "/20",
      "/21"
    ],
    "correct": [
      3
    ],
    "explanation": "/21 provides 2046 usable addresses, while the next longer prefix provides 1022.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-479",
    "topic": "fundamentals",
    "question": "What is the maximum normal Ethernet payload MTU without jumbo frames?",
    "options": [
      "9000 bytes",
      "1500 bytes",
      "1518 bytes",
      "1522 bytes"
    ],
    "correct": [
      1
    ],
    "explanation": "The standard IP MTU on Ethernet is 1500 bytes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-480",
    "topic": "fundamentals",
    "question": "What is the minimum ordinary Ethernet frame length including FCS but excluding preamble?",
    "options": [
      "64 bytes",
      "46 bytes",
      "60 bytes",
      "128 bytes"
    ],
    "correct": [
      0
    ],
    "explanation": "The minimum Ethernet frame is 64 bytes including the FCS.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-481",
    "topic": "fundamentals",
    "question": "Which Ethernet field identifies IPv4 versus IPv6 in Ethernet II?",
    "options": [
      "FCS",
      "Preamble",
      "Source MAC",
      "EtherType"
    ],
    "correct": [
      3
    ],
    "explanation": "EtherType identifies the encapsulated protocol.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-482",
    "topic": "fundamentals",
    "question": "What does a router ordinarily rewrite when forwarding an Ethernet-encapsulated IPv4 packet to another Ethernet link?",
    "options": [
      "TCP ports always",
      "Application payload",
      "Source and destination Ethernet MAC addresses",
      "Both IP addresses regardless of NAT"
    ],
    "correct": [
      2
    ],
    "explanation": "Each routed Ethernet hop uses a new link-layer header.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-483",
    "topic": "fundamentals",
    "question": "What is the purpose of the Ethernet preamble?",
    "options": [
      "TCP retransmission",
      "Receiver synchronization",
      "VLAN identification",
      "IP error reporting"
    ],
    "correct": [
      1
    ],
    "explanation": "The preamble synchronizes the receiver before the frame.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-484",
    "topic": "fundamentals",
    "question": "Which topology uses access, distribution and core tiers?",
    "options": [
      "Three-tier campus",
      "Spine-leaf only",
      "Point-to-point WAN",
      "Collapsed core"
    ],
    "correct": [
      0
    ],
    "explanation": "A three-tier campus separates all three roles.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-485",
    "topic": "fundamentals",
    "question": "Which network device primarily filters flows based on security policy?",
    "options": [
      "Passive patch panel",
      "Repeater",
      "Unmanaged hub",
      "Firewall"
    ],
    "correct": [
      3
    ],
    "explanation": "Firewalls enforce traffic policy.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-486",
    "topic": "fundamentals",
    "question": "Which type of copper Ethernet interference is caused by signals coupling between wire pairs?",
    "options": [
      "Optical attenuation",
      "Route recursion",
      "Crosstalk",
      "Modal dispersion"
    ],
    "correct": [
      2
    ],
    "explanation": "Crosstalk is unwanted coupling between adjacent circuits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-487",
    "topic": "fundamentals",
    "question": "What does an interface input queue drop generally suggest?",
    "options": [
      "VLAN number exceeds 4094",
      "Traffic exceeds available processing or buffer capacity",
      "DNS record missing",
      "NTP clock drift only"
    ],
    "correct": [
      1
    ],
    "explanation": "Queue drops can occur during congestion.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-488",
    "topic": "fundamentals",
    "question": "Which IEEE standard defines 10GBASE-SR optical Ethernet?",
    "options": [
      "802.3",
      "802.11",
      "802.1X",
      "802.1D"
    ],
    "correct": [
      0
    ],
    "explanation": "10 Gigabit Ethernet is defined within IEEE 802.3.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-489",
    "topic": "fundamentals",
    "question": "What does 1000BASE-T normally use?",
    "options": [
      "Single-mode fibre",
      "One coaxial conductor",
      "Two optical wavelengths",
      "Four twisted copper pairs"
    ],
    "correct": [
      3
    ],
    "explanation": "1000BASE-T uses four balanced twisted pairs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-490",
    "topic": "fundamentals",
    "question": "What is the usual maximum channel length for 1000BASE-T over compliant copper cabling?",
    "options": [
      "300 metres",
      "1000 metres",
      "100 metres",
      "10 metres"
    ],
    "correct": [
      2
    ],
    "explanation": "A standards-compliant twisted-pair channel is normally limited to 100 m.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-491",
    "topic": "fundamentals",
    "question": "Which wireless band generally experiences more attenuation through walls, all else equal?",
    "options": [
      "Frequency never matters",
      "5 GHz compared with 2.4 GHz",
      "2.4 GHz compared with 5 GHz",
      "Both always identical"
    ],
    "correct": [
      1
    ],
    "explanation": "Higher frequencies generally have greater propagation loss.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-492",
    "topic": "fundamentals",
    "question": "What is the meaning of RSSI in wireless networking?",
    "options": [
      "Received signal strength indicator",
      "Routing session state identifier",
      "Radio security service interface",
      "Remote switch system index"
    ],
    "correct": [
      0
    ],
    "explanation": "RSSI represents received signal strength.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-493",
    "topic": "fundamentals",
    "question": "Which wireless metric compares received signal strength to background noise?",
    "options": [
      "MTU",
      "TTL",
      "CRC",
      "SNR"
    ],
    "correct": [
      3
    ],
    "explanation": "Signal-to-noise ratio measures signal relative to noise.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-494",
    "topic": "fundamentals",
    "question": "What is a hidden-node problem in Wi-Fi?",
    "options": [
      "DHCP server is hidden",
      "AP has no IP address",
      "Stations cannot hear each other but contend for the same AP",
      "SSID is not broadcast"
    ],
    "correct": [
      2
    ],
    "explanation": "Hidden stations can transmit simultaneously and collide at the AP.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-495",
    "topic": "fundamentals",
    "question": "Which medium access method is commonly used by Wi-Fi?",
    "options": [
      "OSPF SPF",
      "CSMA/CA",
      "CSMA/CD on full duplex",
      "Token ring"
    ],
    "correct": [
      1
    ],
    "explanation": "Wi-Fi uses collision avoidance rather than collision detection.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-496",
    "topic": "fundamentals",
    "question": "Which IPv6 address represents the unspecified address?",
    "options": [
      "::",
      "::1",
      "FF02::1",
      "FE80::1"
    ],
    "correct": [
      0
    ],
    "explanation": "All-zero IPv6 address indicates unspecified source or address.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-497",
    "topic": "fundamentals",
    "question": "Which IPv6 multicast address reaches all nodes on the local link?",
    "options": [
      "FF02::2",
      "FF05::1",
      "FE80::1",
      "FF02::1"
    ],
    "correct": [
      3
    ],
    "explanation": "FF02::1 is link-local all-nodes multicast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-498",
    "topic": "fundamentals",
    "question": "Which IPv6 multicast address reaches all routers on the local link?",
    "options": [
      "FF01::1",
      "FC00::2",
      "FF02::2",
      "FF02::1"
    ],
    "correct": [
      2
    ],
    "explanation": "FF02::2 is link-local all-routers multicast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-499",
    "topic": "fundamentals",
    "question": "Which prefix is reserved for IPv6 unique local addresses?",
    "options": [
      "2001:db8::/32",
      "FC00::/7",
      "FE80::/10",
      "FF00::/8"
    ],
    "correct": [
      1
    ],
    "explanation": "Unique local addresses occupy FC00::/7.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-500",
    "topic": "fundamentals",
    "question": "Which IPv6 mechanism supplies prefix information for SLAAC?",
    "options": [
      "Router Advertisement",
      "ARP reply",
      "DNS PTR",
      "TCP SYN"
    ],
    "correct": [
      0
    ],
    "explanation": "Router Advertisements can carry autonomous prefix information.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-501",
    "topic": "fundamentals",
    "question": "Which ICMPv6 message may a host send to request a Router Advertisement?",
    "options": [
      "Neighbor Advertisement",
      "Echo Reply",
      "Packet Too Big",
      "Router Solicitation"
    ],
    "correct": [
      3
    ],
    "explanation": "Router Solicitation requests immediate router advertisements.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-502",
    "topic": "fundamentals",
    "question": "What does Duplicate Address Detection test?",
    "options": [
      "Whether TCP port is open",
      "Whether a VLAN is trunked",
      "Whether a tentative IPv6 address is already in use on the link",
      "Whether a DNS name exists"
    ],
    "correct": [
      2
    ],
    "explanation": "DAD uses Neighbor Solicitation to detect duplicates.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-503",
    "topic": "fundamentals",
    "question": "Which IPv4 range is reserved for loopback?",
    "options": [
      "100.64.0.0/10",
      "127.0.0.0/8",
      "169.254.0.0/16",
      "224.0.0.0/4"
    ],
    "correct": [
      1
    ],
    "explanation": "The entire 127/8 range is reserved for loopback.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-504",
    "topic": "fundamentals",
    "question": "Which IPv4 block is reserved for multicast?",
    "options": [
      "224.0.0.0/4",
      "240.0.0.0/4",
      "192.168.0.0/16",
      "127.0.0.0/8"
    ],
    "correct": [
      0
    ],
    "explanation": "Class D address space is used for multicast.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-505",
    "topic": "fundamentals",
    "question": "Which IPv4 range is designated shared address space for carrier-grade NAT?",
    "options": [
      "10.0.0.0/8",
      "172.16.0.0/12",
      "192.168.0.0/16",
      "100.64.0.0/10"
    ],
    "correct": [
      3
    ],
    "explanation": "RFC 6598 reserves 100.64/10 for shared address space.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-506",
    "topic": "fundamentals",
    "question": "What is a broadcast domain?",
    "options": [
      "A single TCP connection",
      "All interfaces on a router",
      "A set of devices reachable by a Layer 2 broadcast",
      "Every host on the internet"
    ],
    "correct": [
      2
    ],
    "explanation": "VLANs normally define separate broadcast domains.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-507",
    "topic": "fundamentals",
    "question": "What is a collision domain in switched half-duplex Ethernet?",
    "options": [
      "A DNS zone",
      "A segment on which simultaneous transmissions can collide",
      "Every VLAN in a campus",
      "An entire routed WAN"
    ],
    "correct": [
      1
    ],
    "explanation": "Switch ports separate collision domains.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-508",
    "topic": "fundamentals",
    "question": "Which field limits IPv6 packet forwarding lifetime?",
    "options": [
      "Hop Limit",
      "Flow Label",
      "Traffic Class",
      "Payload Length"
    ],
    "correct": [
      0
    ],
    "explanation": "Routers decrement Hop Limit on forwarding.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-509",
    "topic": "fundamentals",
    "question": "What happens to an IPv6 packet that exceeds the next-hop MTU?",
    "options": [
      "Router fragments it",
      "Switch divides it into TCP segments",
      "Router increases link MTU",
      "Router drops it and normally sends ICMPv6 Packet Too Big"
    ],
    "correct": [
      3
    ],
    "explanation": "IPv6 routers do not fragment forwarded packets.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-510",
    "topic": "fundamentals",
    "question": "What does a virtual switch in a hypervisor provide?",
    "options": [
      "DNS root service",
      "Physical optical conversion",
      "Layer 2 connectivity for virtual NICs",
      "CPU instruction emulation only"
    ],
    "correct": [
      2
    ],
    "explanation": "Virtual switches connect virtual interfaces and uplinks.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-511",
    "topic": "fundamentals",
    "question": "What is the main distinction between a Layer 2 and a Layer 3 switch?",
    "options": [
      "Layer 2 switches require wireless",
      "Layer 3 switch can route IP traffic between networks",
      "Layer 2 switches cannot learn MAC addresses",
      "Layer 3 switches never forward Ethernet"
    ],
    "correct": [
      1
    ],
    "explanation": "Layer 3 switching adds routing functionality.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-512",
    "topic": "fundamentals",
    "question": "What is the purpose of a patch panel?",
    "options": [
      "Organize and terminate permanent cabling",
      "Forward IP packets",
      "Provide NAT mappings",
      "Issue DHCP addresses"
    ],
    "correct": [
      0
    ],
    "explanation": "Patch panels are passive cabling infrastructure.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-513",
    "topic": "access",
    "question": "Which IOS command shows detailed switchport administrative and operational modes?",
    "options": [
      "show ip interface brief",
      "show ip route",
      "show ntp status",
      "show interfaces switchport"
    ],
    "correct": [
      3
    ],
    "explanation": "Switchport output includes access, trunk and negotiation details.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-514",
    "topic": "access",
    "question": "Which IOS command disables DTP negotiation on a statically configured trunk?",
    "options": [
      "no cdp run",
      "switchport mode dynamic auto",
      "switchport nonegotiate",
      "no switchport"
    ],
    "correct": [
      2
    ],
    "explanation": "nonegotiate suppresses DTP messages on supported ports.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-515",
    "topic": "access",
    "question": "Two DTP-capable ports are both dynamic auto. What normally occurs?",
    "options": [
      "Both ports become routed",
      "No trunk forms",
      "Trunk forms immediately",
      "LACP bundle forms"
    ],
    "correct": [
      1
    ],
    "explanation": "Dynamic auto waits for a trunk negotiation initiator.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-516",
    "topic": "access",
    "question": "Which DTP combination normally negotiates a trunk?",
    "options": [
      "Dynamic desirable and dynamic auto",
      "Dynamic auto and dynamic auto",
      "Access and access",
      "Routed and access"
    ],
    "correct": [
      0
    ],
    "explanation": "Desirable actively negotiates trunking.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-517",
    "topic": "access",
    "question": "Which VLAN ID is reserved and cannot be assigned as an ordinary VLAN?",
    "options": [
      "4000",
      "100",
      "4094",
      "4095"
    ],
    "correct": [
      3
    ],
    "explanation": "VLAN IDs 0 and 4095 are reserved.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-518",
    "topic": "access",
    "question": "How many bits are allocated to the VLAN identifier in an 802.1Q tag?",
    "options": [
      "16",
      "24",
      "12",
      "8"
    ],
    "correct": [
      2
    ],
    "explanation": "The VLAN ID occupies 12 bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-519",
    "topic": "access",
    "question": "How many bytes does a standard 802.1Q tag add to an Ethernet frame?",
    "options": [
      "12",
      "4",
      "2",
      "8"
    ],
    "correct": [
      1
    ],
    "explanation": "The TPID and TCI together add four bytes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-520",
    "topic": "access",
    "question": "Which 802.1Q field provides Layer 2 priority marking?",
    "options": [
      "PCP",
      "VID",
      "FCS",
      "EtherType payload"
    ],
    "correct": [
      0
    ],
    "explanation": "Priority Code Point is a three-bit field.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-521",
    "topic": "access",
    "question": "Which command removes a VLAN from the global VLAN database on IOS?",
    "options": [
      "no switchport access vlan 30",
      "clear vlan interface 30",
      "shutdown vlan 30",
      "no vlan 30"
    ],
    "correct": [
      3
    ],
    "explanation": "The global no vlan command deletes the VLAN.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-522",
    "topic": "access",
    "question": "What is a common result when an access port is assigned to a deleted VLAN?",
    "options": [
      "It becomes an LACP member",
      "It always moves to native VLAN",
      "The port becomes inactive for that VLAN",
      "It automatically routes traffic"
    ],
    "correct": [
      2
    ],
    "explanation": "The assigned VLAN must exist for ordinary switching.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-523",
    "topic": "access",
    "question": "What is the purpose of the STP extended system ID?",
    "options": [
      "Identify DHCP relay",
      "Incorporate a VLAN or instance identifier into the bridge ID",
      "Store router IPv4 address",
      "Increase Ethernet MTU"
    ],
    "correct": [
      1
    ],
    "explanation": "The bridge ID includes a system ID extension.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-524",
    "topic": "access",
    "question": "In default per-VLAN STP, which priority increments can be configured with extended system ID?",
    "options": [
      "4096",
      "1",
      "256",
      "1024"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority uses four high-order bits, in steps of 4096.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-525",
    "topic": "access",
    "question": "On the root bridge, what role do its ordinary active STP ports normally have?",
    "options": [
      "Root",
      "Alternate",
      "Backup",
      "Designated"
    ],
    "correct": [
      3
    ],
    "explanation": "The root bridge is designated for its directly connected segments in ordinary topology.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-526",
    "topic": "access",
    "question": "What happens when a superior BPDU arrives on a Root Guard port?",
    "options": [
      "Port deletes its VLAN",
      "Switch disables routing globally",
      "Port enters root-inconsistent state",
      "Port immediately becomes root port"
    ],
    "correct": [
      2
    ],
    "explanation": "Root Guard prevents a superior root from being accepted on that port.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-527",
    "topic": "access",
    "question": "Which feature protects against a unidirectional failure causing an STP blocking port to forward unexpectedly?",
    "options": [
      "NAT overload",
      "Loop Guard",
      "PortFast",
      "DHCP relay"
    ],
    "correct": [
      1
    ],
    "explanation": "Loop Guard prevents unexpected forwarding when BPDUs stop arriving.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-528",
    "topic": "access",
    "question": "Which command displays STP information for VLAN 20?",
    "options": [
      "show spanning-tree vlan 20",
      "show vlan id 20 only",
      "show ip route vlan 20",
      "show etherchannel vlan 20"
    ],
    "correct": [
      0
    ],
    "explanation": "The spanning-tree command shows root and port information.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-529",
    "topic": "access",
    "question": "What does RSTP use for rapid convergence on point-to-point links?",
    "options": [
      "DHCP DORA",
      "TCP slow start",
      "NAT translations",
      "Proposal and agreement mechanism"
    ],
    "correct": [
      3
    ],
    "explanation": "RSTP synchronizes port roles through proposal/agreement.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-530",
    "topic": "access",
    "question": "Which traditional STP states are combined into RSTP discarding?",
    "options": [
      "Forwarding and listening",
      "Learning and disabled only",
      "Disabled, blocking and listening",
      "Learning and forwarding"
    ],
    "correct": [
      2
    ],
    "explanation": "RSTP simplifies non-forwarding states into discarding.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-531",
    "topic": "access",
    "question": "What does a Cisco EtherChannel summary flag P typically identify for a member port?",
    "options": [
      "Down physical port",
      "Bundled in port-channel",
      "Standalone routed interface",
      "Suspended member"
    ],
    "correct": [
      1
    ],
    "explanation": "P identifies a member bundled in the port-channel.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-532",
    "topic": "access",
    "question": "What is the usual Cisco LACP mode that forces an EtherChannel without negotiation?",
    "options": [
      "on",
      "active",
      "passive",
      "desirable"
    ],
    "correct": [
      0
    ],
    "explanation": "Mode on statically bundles links without LACP or PAgP.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-533",
    "topic": "access",
    "question": "Which command displays LACP neighbor information?",
    "options": [
      "show cdp traffic",
      "show ip ospf neighbor",
      "show interfaces status",
      "show lacp neighbor"
    ],
    "correct": [
      3
    ],
    "explanation": "LACP neighbor output shows partner details.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-534",
    "topic": "access",
    "question": "What should be configured consistently on a Layer 2 port-channel and its members?",
    "options": [
      "Different duplex per member",
      "Unique IP per member",
      "Trunk or access VLAN settings",
      "Different native VLAN per member"
    ],
    "correct": [
      2
    ],
    "explanation": "Compatible switchport settings are required for bundling.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-535",
    "topic": "access",
    "question": "Why may one large flow use only one EtherChannel member link?",
    "options": [
      "All links use different VLANs",
      "Hash-based load balancing keeps a flow on one member",
      "LACP always disables other links",
      "STP blocks every member except one"
    ],
    "correct": [
      1
    ],
    "explanation": "Hashing commonly maintains flow ordering.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-536",
    "topic": "access",
    "question": "Which command enables LLDP globally on supported IOS switches?",
    "options": [
      "lldp run",
      "cdp run",
      "lldp enable interface global",
      "ip lldp"
    ],
    "correct": [
      0
    ],
    "explanation": "lldp run enables LLDP globally.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-537",
    "topic": "access",
    "question": "Which LLDP command disables sending advertisements on one interface?",
    "options": [
      "no lldp run",
      "no cdp enable",
      "no lldp receive",
      "no lldp transmit"
    ],
    "correct": [
      3
    ],
    "explanation": "Transmit controls outgoing LLDP advertisements.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-538",
    "topic": "access",
    "question": "What is a possible security reason to disable CDP on untrusted access ports?",
    "options": [
      "Disable DHCP attacks completely",
      "Encrypt user traffic",
      "Reduce exposure of device information",
      "Prevent every Layer 2 loop"
    ],
    "correct": [
      2
    ],
    "explanation": "Discovery advertisements can disclose device details.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-539",
    "topic": "access",
    "question": "Which protocol carries information about a voice VLAN to many IP phones?",
    "options": [
      "IPsec",
      "LLDP-MED",
      "OSPF",
      "NTP"
    ],
    "correct": [
      1
    ],
    "explanation": "LLDP-MED supports network policy advertisement.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-540",
    "topic": "access",
    "question": "Which AP mode primarily scans for wireless interference and rogue devices rather than serving ordinary clients?",
    "options": [
      "Monitor",
      "Local",
      "Bridge only",
      "FlexConnect local switching"
    ],
    "correct": [
      0
    ],
    "explanation": "Monitor-mode APs focus on scanning.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-541",
    "topic": "access",
    "question": "Which wireless design allows an AP to forward client traffic locally while centrally managed?",
    "options": [
      "Central switching only",
      "Standalone Ethernet hub",
      "OSPF passive interface",
      "FlexConnect local switching"
    ],
    "correct": [
      3
    ],
    "explanation": "FlexConnect can switch selected WLANs at the branch.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-542",
    "topic": "access",
    "question": "What is a lightweight AP's main management relationship?",
    "options": [
      "DNS assigns radio channels",
      "STP selects SSIDs",
      "A WLC controls its configuration and operation",
      "Each client manages AP routing"
    ],
    "correct": [
      2
    ],
    "explanation": "A controller manages lightweight APs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-543",
    "topic": "access",
    "question": "What is a typical purpose of a distribution system in Wi-Fi?",
    "options": [
      "Determine subnet masks",
      "Connect basic service sets to the wider network",
      "Encrypt every IP header",
      "Replace DHCP"
    ],
    "correct": [
      1
    ],
    "explanation": "The distribution system interconnects wireless cells and wired networks.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-544",
    "topic": "access",
    "question": "Which 802.11 service set uses infrastructure APs and a shared SSID across multiple BSSs?",
    "options": [
      "ESS",
      "IBSS only",
      "VLAN trunk",
      "OSPF area"
    ],
    "correct": [
      0
    ],
    "explanation": "An extended service set joins multiple basic service sets.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-545",
    "topic": "access",
    "question": "What is a typical advantage of 5 GHz Wi-Fi over crowded 2.4 GHz deployments?",
    "options": [
      "Always greater coverage through walls",
      "Never subject to interference",
      "No regulatory restrictions",
      "More available non-overlapping channels, depending on region"
    ],
    "correct": [
      3
    ],
    "explanation": "5 GHz generally provides more usable channel choices.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-546",
    "topic": "access",
    "question": "What is the purpose of DFS in applicable 5 GHz channels?",
    "options": [
      "Select default gateway",
      "Encrypt data frames",
      "Avoid interference with radar systems",
      "Assign DHCP addresses"
    ],
    "correct": [
      2
    ],
    "explanation": "Dynamic Frequency Selection detects radar and changes channels when required.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-547",
    "topic": "access",
    "question": "What is a channel-width trade-off in wireless design?",
    "options": [
      "Width has no impact on spectrum use",
      "Wider channels can increase throughput but reduce channel reuse opportunities",
      "Wider channels always eliminate interference",
      "Narrower channels always double throughput"
    ],
    "correct": [
      1
    ],
    "explanation": "Wider channels consume more spectrum.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-548",
    "topic": "access",
    "question": "What is the primary purpose of wireless roaming?",
    "options": [
      "Allow a client to move between APs while maintaining connectivity",
      "Change the client's MAC every packet",
      "Route between OSPF areas",
      "Disable authentication"
    ],
    "correct": [
      0
    ],
    "explanation": "Roaming supports mobility within a wireless deployment.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-549",
    "topic": "access",
    "question": "Which wireless architecture uses independently configured APs without a central WLC?",
    "options": [
      "Lightweight AP only",
      "CAPWAP tunnel only",
      "Spine-leaf",
      "Autonomous AP"
    ],
    "correct": [
      3
    ],
    "explanation": "Autonomous APs manage their own configuration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-550",
    "topic": "access",
    "question": "Which controller interface commonly provides an IP address for WLC administration?",
    "options": [
      "Client radio antenna",
      "Native VLAN tag",
      "Management interface",
      "Console-only interface"
    ],
    "correct": [
      2
    ],
    "explanation": "The management interface supports controller management.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-551",
    "topic": "access",
    "question": "Which CAPWAP UDP port carries control messages?",
    "options": [
      "4789",
      "5246",
      "5247",
      "1812"
    ],
    "correct": [
      1
    ],
    "explanation": "CAPWAP control uses UDP 5246.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-552",
    "topic": "access",
    "question": "Which CAPWAP UDP port carries data messages?",
    "options": [
      "5247",
      "5246",
      "1813",
      "67"
    ],
    "correct": [
      0
    ],
    "explanation": "CAPWAP data uses UDP 5247.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-553",
    "topic": "access",
    "question": "What is the purpose of a WLAN-to-VLAN mapping?",
    "options": [
      "Change client TCP ports",
      "Assign STP root bridge",
      "Convert Wi-Fi into IPsec",
      "Associate client traffic with the intended Layer 2 network"
    ],
    "correct": [
      3
    ],
    "explanation": "WLAN mapping determines client network placement.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-554",
    "topic": "access",
    "question": "Which command verifies a switch interface's speed and duplex on common IOS Catalyst platforms?",
    "options": [
      "show access-lists",
      "show spanning-tree root",
      "show interfaces status",
      "show ip route"
    ],
    "correct": [
      2
    ],
    "explanation": "Interface status includes speed and duplex.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-555",
    "topic": "access",
    "question": "A switch interface shows err-disabled due to BPDU Guard. What should happen before re-enabling it?",
    "options": [
      "Increase OSPF cost",
      "Remove the unexpected BPDU source or correct the topology",
      "Disable all STP in the campus",
      "Change DNS server"
    ],
    "correct": [
      1
    ],
    "explanation": "Correct the cause before restoring the protected interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-556",
    "topic": "connectivity",
    "question": "What is the purpose of a routing table's gateway of last resort?",
    "options": [
      "Provide a default forwarding path when no more specific route matches",
      "Always override all connected routes",
      "Select the STP root",
      "Resolve DNS names"
    ],
    "correct": [
      0
    ],
    "explanation": "A default route is used only when no longer prefix matches.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-557",
    "topic": "connectivity",
    "question": "Which IOS route code identifies an EIGRP-learned route?",
    "options": [
      "O",
      "R",
      "B",
      "D"
    ],
    "correct": [
      3
    ],
    "explanation": "D identifies EIGRP routes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-558",
    "topic": "connectivity",
    "question": "Which IOS route code identifies a BGP-learned route?",
    "options": [
      "S",
      "L",
      "B",
      "D"
    ],
    "correct": [
      2
    ],
    "explanation": "B denotes BGP.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-559",
    "topic": "connectivity",
    "question": "Which IOS route code identifies RIP routes?",
    "options": [
      "D",
      "R",
      "O",
      "C"
    ],
    "correct": [
      1
    ],
    "explanation": "R identifies RIP.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-560",
    "topic": "connectivity",
    "question": "Which IOS route code suffix marks a candidate default route?",
    "options": [
      "*",
      "+",
      "#",
      "!"
    ],
    "correct": [
      0
    ],
    "explanation": "An asterisk denotes a candidate default route.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-561",
    "topic": "connectivity",
    "question": "What is the default Cisco administrative distance of internal EIGRP?",
    "options": [
      "110",
      "120",
      "170",
      "90"
    ],
    "correct": [
      3
    ],
    "explanation": "Internal EIGRP uses AD 90.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-562",
    "topic": "connectivity",
    "question": "What is the default Cisco administrative distance of RIP?",
    "options": [
      "90",
      "20",
      "120",
      "110"
    ],
    "correct": [
      2
    ],
    "explanation": "RIP defaults to AD 120.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-563",
    "topic": "connectivity",
    "question": "What is the default Cisco administrative distance of external BGP?",
    "options": [
      "90",
      "20",
      "200",
      "110"
    ],
    "correct": [
      1
    ],
    "explanation": "eBGP has AD 20 by default.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-564",
    "topic": "connectivity",
    "question": "What does administrative distance of 255 indicate on IOS?",
    "options": [
      "Route source is not usable for installation",
      "Highest preference",
      "Directly connected network",
      "Default OSPF metric"
    ],
    "correct": [
      0
    ],
    "explanation": "AD 255 means the source is considered unreachable.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-565",
    "topic": "connectivity",
    "question": "Which configuration creates a floating static route with AD 200?",
    "options": [
      "ip route 192.0.2.0 255.255.255.0 200 10.0.0.2",
      "ip route 192.0.2.0 0.0.0.255 10.0.0.2 200",
      "ip route 192.0.2.0 255.255.255.0 10.0.0.2",
      "ip route 192.0.2.0 255.255.255.0 10.0.0.2 200"
    ],
    "correct": [
      3
    ],
    "explanation": "The final optional number sets administrative distance.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-566",
    "topic": "connectivity",
    "question": "Which static route type explicitly specifies both outgoing interface and next hop?",
    "options": [
      "Dynamic route",
      "Local host route",
      "Fully specified static route",
      "Recursive static route only"
    ],
    "correct": [
      2
    ],
    "explanation": "A fully specified route provides both forwarding details.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-567",
    "topic": "connectivity",
    "question": "What is a host route's IPv4 prefix length?",
    "options": [
      "/0",
      "/32",
      "/31",
      "/24"
    ],
    "correct": [
      1
    ],
    "explanation": "A /32 identifies one exact IPv4 destination.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-568",
    "topic": "connectivity",
    "question": "What is a host route's IPv6 prefix length?",
    "options": [
      "/128",
      "/64",
      "/127",
      "/0"
    ],
    "correct": [
      0
    ],
    "explanation": "A /128 identifies one exact IPv6 destination.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-569",
    "topic": "connectivity",
    "question": "Which IOS command shows IPv4 interface addresses and basic interface states?",
    "options": [
      "show interfaces trunk",
      "show mac address-table",
      "show ip ospf database",
      "show ip interface brief"
    ],
    "correct": [
      3
    ],
    "explanation": "The brief output lists interface IP and status/protocol.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-570",
    "topic": "connectivity",
    "question": "An interface displays up/down in show ip interface brief. What does that mean?",
    "options": [
      "Both layers up",
      "IP routing disabled globally",
      "Physical/interface status up, line protocol down",
      "Administrative shutdown"
    ],
    "correct": [
      2
    ],
    "explanation": "The first status and line protocol represent different layers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-571",
    "topic": "connectivity",
    "question": "Which OSPF packet type discovers and maintains neighbors?",
    "options": [
      "LS Acknowledgment",
      "Hello",
      "LS Update only",
      "Database Description only"
    ],
    "correct": [
      1
    ],
    "explanation": "Hello packets establish and maintain neighbor relationships.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-572",
    "topic": "connectivity",
    "question": "Which OSPF packet type summarizes database contents during adjacency formation?",
    "options": [
      "Database Description",
      "Hello",
      "Link State Update only",
      "Link State Acknowledgment"
    ],
    "correct": [
      0
    ],
    "explanation": "DD packets exchange database summaries.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-573",
    "topic": "connectivity",
    "question": "Which OSPF database holds topology information?",
    "options": [
      "ARP cache",
      "MAC table",
      "NAT table",
      "Link-state database"
    ],
    "correct": [
      3
    ],
    "explanation": "LSDB contains link-state information used by SPF.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-574",
    "topic": "connectivity",
    "question": "Which command displays the OSPF link-state database?",
    "options": [
      "show spanning-tree",
      "show ip arp",
      "show ip ospf database",
      "show ip route static"
    ],
    "correct": [
      2
    ],
    "explanation": "The database output shows LSAs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-575",
    "topic": "connectivity",
    "question": "Which command shows OSPF interface timers and cost?",
    "options": [
      "show ip protocols only",
      "show ip ospf interface",
      "show ip nat statistics",
      "show cdp neighbors"
    ],
    "correct": [
      1
    ],
    "explanation": "OSPF interface output includes cost, network type and timers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-576",
    "topic": "connectivity",
    "question": "Which OSPF command enables area 0 on a particular IPv4 IOS interface for process 1?",
    "options": [
      "ip ospf 1 area 0",
      "router ospf 1 area 0",
      "ospf network area 0",
      "ip route ospf 1"
    ],
    "correct": [
      0
    ],
    "explanation": "The interface-level command activates OSPF directly.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-577",
    "topic": "connectivity",
    "question": "Which wildcard mask selects exactly one interface IP in an OSPF network statement?",
    "options": [
      "255.255.255.255",
      "0.0.0.255",
      "255.255.255.0",
      "0.0.0.0"
    ],
    "correct": [
      3
    ],
    "explanation": "A zero wildcard requires an exact match.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-578",
    "topic": "connectivity",
    "question": "What is the effect of the OSPF network statement on IOS?",
    "options": [
      "Sets the router ID directly",
      "Advertises every external prefix automatically",
      "Selects matching interfaces for OSPF and assigns their area",
      "Creates a static route to the stated network"
    ],
    "correct": [
      2
    ],
    "explanation": "The network statement matches local interface addresses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-579",
    "topic": "connectivity",
    "question": "Which router ID is preferred by IOS OSPF if none is configured and loopbacks exist at process initialization?",
    "options": [
      "Area number",
      "Highest IPv4 address on a loopback",
      "Lowest physical interface address",
      "Highest MAC address"
    ],
    "correct": [
      1
    ],
    "explanation": "IOS normally prefers the highest loopback IPv4 address.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-580",
    "topic": "connectivity",
    "question": "What is an OSPF router ID's format?",
    "options": [
      "32-bit value represented as dotted decimal",
      "48-bit MAC address",
      "128-bit IPv6 address only",
      "16-bit VLAN ID"
    ],
    "correct": [
      0
    ],
    "explanation": "OSPF identifies routers with a 32-bit ID.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-581",
    "topic": "connectivity",
    "question": "What is the typical default OSPF hello interval for broadcast Ethernet on IOS?",
    "options": [
      "1 second",
      "30 seconds",
      "60 seconds",
      "10 seconds"
    ],
    "correct": [
      3
    ],
    "explanation": "Broadcast Ethernet commonly uses 10-second hellos.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-582",
    "topic": "connectivity",
    "question": "What is the typical default OSPF dead interval for broadcast Ethernet on IOS?",
    "options": [
      "120 seconds",
      "5 seconds",
      "40 seconds",
      "10 seconds"
    ],
    "correct": [
      2
    ],
    "explanation": "The default dead interval is four times the hello interval.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-583",
    "topic": "connectivity",
    "question": "What is the OSPF BDR's role?",
    "options": [
      "Assign IP addresses",
      "Take over DR duties if the DR fails",
      "Block all data traffic",
      "Replace every DROTHER router"
    ],
    "correct": [
      1
    ],
    "explanation": "The backup designated router is prepared to replace the DR.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-584",
    "topic": "connectivity",
    "question": "Which protocol provides a standards-based first-hop redundancy mechanism?",
    "options": [
      "VRRP",
      "HSRP only",
      "LACP",
      "CDP"
    ],
    "correct": [
      0
    ],
    "explanation": "VRRP is standardized.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-585",
    "topic": "connectivity",
    "question": "What does equal-cost multipath routing allow?",
    "options": [
      "Ignore the longest-prefix rule",
      "Route every packet through every path",
      "Remove need for route metrics",
      "Install multiple suitable equal-cost next hops"
    ],
    "correct": [
      3
    ],
    "explanation": "ECMP allows load sharing over equal-cost paths.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-586",
    "topic": "connectivity",
    "question": "What happens to a directly connected route when the associated interface goes down?",
    "options": [
      "Its metric becomes zero forever",
      "It converts to OSPF",
      "It is normally removed from the routing table",
      "It becomes permanent static route"
    ],
    "correct": [
      2
    ],
    "explanation": "Connected routes depend on operational interface state.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-587",
    "topic": "connectivity",
    "question": "Which routing concept describes aggregating several contiguous networks into one prefix?",
    "options": [
      "VLAN pruning",
      "Route summarization",
      "Port mirroring",
      "NAT overload"
    ],
    "correct": [
      1
    ],
    "explanation": "Summarization reduces the number of advertised prefixes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-588",
    "topic": "connectivity",
    "question": "Which protocol does ping primarily use?",
    "options": [
      "ICMP",
      "TCP",
      "UDP",
      "ARP only"
    ],
    "correct": [
      0
    ],
    "explanation": "Ping uses ICMP echo messages.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-589",
    "topic": "connectivity",
    "question": "Which mechanism allows traceroute to discover intermediate routers?",
    "options": [
      "DNS reverse lookup alone",
      "Ethernet broadcast flooding",
      "LACP negotiation",
      "Progressively increasing TTL or Hop Limit and ICMP expiry responses"
    ],
    "correct": [
      3
    ],
    "explanation": "Each expiry can reveal a hop.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-590",
    "topic": "connectivity",
    "question": "A ping to a remote IP fails. Which conclusion is justified?",
    "options": [
      "The switch is definitely faulty",
      "DNS must be broken",
      "Connectivity or ICMP handling needs investigation",
      "The destination is definitely powered off"
    ],
    "correct": [
      2
    ],
    "explanation": "Ping failure alone does not isolate the cause.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-591",
    "topic": "services",
    "question": "What is the role of the DHCP giaddr field?",
    "options": [
      "Hold TCP destination port",
      "Identify the relay network to the DHCP server",
      "Store DNS hostname",
      "Identify STP root"
    ],
    "correct": [
      1
    ],
    "explanation": "The gateway address helps select the appropriate DHCP subnet.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-592",
    "topic": "services",
    "question": "Which IOS global command starts configuring a DHCP pool named USERS?",
    "options": [
      "ip dhcp pool USERS",
      "dhcp relay USERS",
      "ip helper-address USERS",
      "ip dhcp excluded-address USERS"
    ],
    "correct": [
      0
    ],
    "explanation": "The ip dhcp pool command enters pool configuration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-593",
    "topic": "services",
    "question": "Which DHCP pool command specifies the clients' default gateway?",
    "options": [
      "ip route",
      "router-id",
      "gateway-of-last-resort",
      "default-router"
    ],
    "correct": [
      3
    ],
    "explanation": "The default-router option supplies gateway addresses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-594",
    "topic": "services",
    "question": "Which DHCP pool command specifies DNS resolvers?",
    "options": [
      "domain-lookup",
      "logging host",
      "dns-server",
      "ip name-server only"
    ],
    "correct": [
      2
    ],
    "explanation": "The dns-server DHCP option supplies resolver IPs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-595",
    "topic": "services",
    "question": "Which IOS command shows leased IPv4 addresses from its DHCP server?",
    "options": [
      "show vlan brief",
      "show ip dhcp binding",
      "show ip nat translations",
      "show ip arp only"
    ],
    "correct": [
      1
    ],
    "explanation": "DHCP bindings list allocated leases.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-596",
    "topic": "services",
    "question": "What happens at DHCP T1 under typical lease renewal?",
    "options": [
      "Client attempts renewal with its original server",
      "Client immediately releases address",
      "Client changes VLAN",
      "Server sends ARP for every subnet"
    ],
    "correct": [
      0
    ],
    "explanation": "T1 normally starts unicast renewal.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-597",
    "topic": "services",
    "question": "Which DHCP message informs a server that an offered address appears already in use?",
    "options": [
      "Release",
      "Inform",
      "Offer",
      "Decline"
    ],
    "correct": [
      3
    ],
    "explanation": "DHCPDECLINE reports a detected address conflict.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-598",
    "topic": "services",
    "question": "Which DHCP message requests configuration options without requesting a new lease?",
    "options": [
      "Decline",
      "NAK",
      "Inform",
      "Discover"
    ],
    "correct": [
      2
    ],
    "explanation": "DHCPINFORM can obtain options for an already configured address.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-599",
    "topic": "services",
    "question": "Which DNS transport is used for ordinary small queries by default?",
    "options": [
      "TCP 443 only",
      "UDP 53",
      "TCP 22",
      "UDP 67"
    ],
    "correct": [
      1
    ],
    "explanation": "Classic DNS typically begins with UDP 53; TCP is also supported.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-600",
    "topic": "services",
    "question": "Which DNS record aliases one hostname to another?",
    "options": [
      "CNAME",
      "A",
      "MX",
      "PTR"
    ],
    "correct": [
      0
    ],
    "explanation": "CNAME points an alias to a canonical name.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-601",
    "topic": "services",
    "question": "Which DNS record identifies mail exchangers for a domain?",
    "options": [
      "AAAA",
      "PTR",
      "SOA only",
      "MX"
    ],
    "correct": [
      3
    ],
    "explanation": "MX identifies mail servers and preferences.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-602",
    "topic": "services",
    "question": "What does DNS TTL indicate?",
    "options": [
      "TCP session duration",
      "DHCP lease duration",
      "How long a record may be cached",
      "Maximum Ethernet frame size"
    ],
    "correct": [
      2
    ],
    "explanation": "DNS TTL controls cache lifetime.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-603",
    "topic": "services",
    "question": "What does a recursive DNS resolver do?",
    "options": [
      "Rewrites Ethernet headers only",
      "Obtains an answer on behalf of the client",
      "Assigns VLANs",
      "Elects a routing master"
    ],
    "correct": [
      1
    ],
    "explanation": "A recursive resolver follows DNS resolution as needed.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-604",
    "topic": "services",
    "question": "What is an inside local address in Cisco NAT terminology?",
    "options": [
      "Address of an inside host as represented on the inside network",
      "Public translated address of inside host",
      "Outside server public address",
      "Outside server translated local address"
    ],
    "correct": [
      0
    ],
    "explanation": "Inside local is the internal representation of an inside host.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-605",
    "topic": "services",
    "question": "What is an inside global address in Cisco NAT terminology?",
    "options": [
      "Private inside host address only",
      "Outside host original address",
      "Local loopback only",
      "Address representing an inside host to the outside network"
    ],
    "correct": [
      3
    ],
    "explanation": "Inside global represents the translated inside host.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-606",
    "topic": "services",
    "question": "What is dynamic NAT's main distinction from static NAT?",
    "options": [
      "All mappings are permanent",
      "No translation occurs",
      "Mappings are allocated from a pool on demand",
      "Every inside host always shares a single port"
    ],
    "correct": [
      2
    ],
    "explanation": "Dynamic NAT allocates addresses as needed.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-607",
    "topic": "services",
    "question": "Which IOS keyword enables PAT with an inside source NAT rule?",
    "options": [
      "trunk",
      "overload",
      "preempt",
      "passive"
    ],
    "correct": [
      1
    ],
    "explanation": "Overload enables sharing translated addresses with port identifiers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-608",
    "topic": "services",
    "question": "What does show ip nat statistics report?",
    "options": [
      "NAT counters and configuration summary",
      "STP priorities",
      "Wireless clients only",
      "OSPF topology"
    ],
    "correct": [
      0
    ],
    "explanation": "It provides translation counts and NAT statistics.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-609",
    "topic": "services",
    "question": "Why might PAT run out of available mappings?",
    "options": [
      "VLAN ID exhaustion directly",
      "NTP stratum too low",
      "STP root failure only",
      "Finite address and transport-port resources"
    ],
    "correct": [
      3
    ],
    "explanation": "PAT has a finite translation tuple space.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-610",
    "topic": "services",
    "question": "Which protocol is used by traditional NTP?",
    "options": [
      "UDP 161",
      "TCP 49",
      "UDP 123",
      "TCP 123"
    ],
    "correct": [
      2
    ],
    "explanation": "NTP uses UDP port 123.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-611",
    "topic": "services",
    "question": "What does NTP stratum represent?",
    "options": [
      "Number of NTP clients",
      "Logical distance from a reference clock",
      "Seconds of packet delay",
      "VLAN priority"
    ],
    "correct": [
      1
    ],
    "explanation": "Stratum indicates position in the clock hierarchy.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-612",
    "topic": "services",
    "question": "What is the NTP stratum of an unsynchronized system?",
    "options": [
      "16",
      "0",
      "1",
      "8"
    ],
    "correct": [
      0
    ],
    "explanation": "Stratum 16 indicates unsynchronized.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-613",
    "topic": "services",
    "question": "Which IOS command displays whether the system clock is synchronized by NTP?",
    "options": [
      "show clock detail only",
      "show ip route",
      "show logging",
      "show ntp status"
    ],
    "correct": [
      3
    ],
    "explanation": "NTP status explicitly reports synchronization.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-614",
    "topic": "services",
    "question": "Which SNMP operation retrieves a managed object value?",
    "options": [
      "TRAP",
      "INFORM only",
      "GET",
      "SET"
    ],
    "correct": [
      2
    ],
    "explanation": "GET requests an object's value.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-615",
    "topic": "services",
    "question": "Which SNMP operation modifies a writable managed object?",
    "options": [
      "TRAP",
      "SET",
      "GET",
      "GETNEXT"
    ],
    "correct": [
      1
    ],
    "explanation": "SET requests a change to a managed variable.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-616",
    "topic": "services",
    "question": "What is a MIB in SNMP?",
    "options": [
      "Structured definition of managed objects",
      "MAC address table",
      "Routing protocol database",
      "VLAN trunk list"
    ],
    "correct": [
      0
    ],
    "explanation": "A MIB defines objects identified by OIDs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-617",
    "topic": "services",
    "question": "Which UDP port is conventionally used for SNMP agent requests?",
    "options": [
      "162",
      "123",
      "514",
      "161"
    ],
    "correct": [
      3
    ],
    "explanation": "SNMP agents commonly receive requests on UDP 161.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-618",
    "topic": "services",
    "question": "Which UDP port commonly receives SNMP notifications at a manager?",
    "options": [
      "67",
      "69",
      "162",
      "161"
    ],
    "correct": [
      2
    ],
    "explanation": "SNMP traps and informs commonly target UDP 162.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-619",
    "topic": "services",
    "question": "What is a limitation of SNMPv2c community strings?",
    "options": [
      "No UDP support",
      "No built-in encryption of messages",
      "No read operations",
      "No device monitoring"
    ],
    "correct": [
      1
    ],
    "explanation": "Community-based SNMP lacks cryptographic privacy.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-620",
    "topic": "services",
    "question": "Which syslog level represents debugging?",
    "options": [
      "7",
      "0",
      "3",
      "5"
    ],
    "correct": [
      0
    ],
    "explanation": "Debugging is severity 7.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-621",
    "topic": "services",
    "question": "Which syslog level represents informational messages?",
    "options": [
      "7",
      "4",
      "1",
      "6"
    ],
    "correct": [
      3
    ],
    "explanation": "Informational is severity 6.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-622",
    "topic": "services",
    "question": "Which syslog level represents errors?",
    "options": [
      "5",
      "7",
      "3",
      "0"
    ],
    "correct": [
      2
    ],
    "explanation": "Error is severity 3.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-623",
    "topic": "services",
    "question": "A syslog threshold is warnings (4). Which severities are included?",
    "options": [
      "Only 7",
      "0 through 4",
      "4 through 7",
      "Only 4"
    ],
    "correct": [
      1
    ],
    "explanation": "Threshold logging includes more severe messages with lower numbers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-624",
    "topic": "services",
    "question": "Which IOS command configures a remote syslog destination?",
    "options": [
      "logging host 192.0.2.10",
      "ntp server 192.0.2.10",
      "ip helper-address 192.0.2.10",
      "snmp-server community 192.0.2.10"
    ],
    "correct": [
      0
    ],
    "explanation": "logging host sets a remote logging target.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-625",
    "topic": "services",
    "question": "Which traditional syslog transport uses UDP port 514?",
    "options": [
      "SNMP",
      "NTP",
      "SSH",
      "Syslog"
    ],
    "correct": [
      3
    ],
    "explanation": "Traditional syslog commonly uses UDP 514.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-626",
    "topic": "services",
    "question": "What is the purpose of QoS queuing?",
    "options": [
      "Select OSPF router IDs",
      "Encrypt wireless traffic",
      "Determine how competing packets wait for transmission",
      "Allocate DNS names"
    ],
    "correct": [
      2
    ],
    "explanation": "Queues schedule packets when output capacity is contested.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-627",
    "topic": "services",
    "question": "Which QoS behavior is important for delay-sensitive voice traffic?",
    "options": [
      "Always best effort without classification",
      "Low-latency priority queuing with appropriate limits",
      "Indefinite buffering",
      "Random packet loss"
    ],
    "correct": [
      1
    ],
    "explanation": "Priority scheduling can reduce voice delay and jitter.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-628",
    "topic": "services",
    "question": "What is jitter?",
    "options": [
      "Variation in packet delay",
      "Absolute link speed",
      "Packet payload size",
      "Number of VLANs"
    ],
    "correct": [
      0
    ],
    "explanation": "Jitter describes variation in arrival delay.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-629",
    "topic": "services",
    "question": "Which metric measures the time a packet takes to reach its destination?",
    "options": [
      "Throughput",
      "RSSI",
      "MTU",
      "Latency"
    ],
    "correct": [
      3
    ],
    "explanation": "Latency is elapsed transit time.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-630",
    "topic": "services",
    "question": "What is packet loss?",
    "options": [
      "Increased DNS TTL",
      "A change in port speed",
      "Packets failing to reach the intended destination",
      "Duplicate MAC learning"
    ],
    "correct": [
      2
    ],
    "explanation": "Loss means packets are dropped or otherwise not delivered.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-631",
    "topic": "services",
    "question": "Which QoS activity changes the DSCP field?",
    "options": [
      "Route summarization",
      "Marking",
      "Classification alone",
      "Queuing alone"
    ],
    "correct": [
      1
    ],
    "explanation": "Marking writes a traffic-class value.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-632",
    "topic": "services",
    "question": "What does congestion avoidance attempt to do?",
    "options": [
      "Manage queues before or during congestion to reduce severe overflow",
      "Increase physical link speed automatically",
      "Disable all packet scheduling",
      "Replace routing"
    ],
    "correct": [
      0
    ],
    "explanation": "Mechanisms such as WRED can drop packets before queues fill.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-633",
    "topic": "services",
    "question": "Which TCP port is used by traditional Telnet?",
    "options": [
      "22",
      "21",
      "25",
      "23"
    ],
    "correct": [
      3
    ],
    "explanation": "Telnet uses TCP 23 and is normally unencrypted.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-634",
    "topic": "services",
    "question": "Which TCP port is used for the FTP control connection?",
    "options": [
      "22",
      "69",
      "21",
      "20"
    ],
    "correct": [
      2
    ],
    "explanation": "FTP control uses TCP 21.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-635",
    "topic": "services",
    "question": "Which UDP port does an initial TFTP request target?",
    "options": [
      "123",
      "69",
      "67",
      "53"
    ],
    "correct": [
      1
    ],
    "explanation": "TFTP initially contacts UDP port 69; subsequent transfer uses negotiated ports.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-636",
    "topic": "services",
    "question": "Which IOS command can copy running configuration to a TFTP server?",
    "options": [
      "copy running-config tftp:",
      "copy tftp: running-config",
      "show running-config tftp",
      "ip tftp server running-config"
    ],
    "correct": [
      0
    ],
    "explanation": "The source is running-config and destination is tftp.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-637",
    "topic": "services",
    "question": "Which IOS command saves running configuration to startup configuration?",
    "options": [
      "copy startup-config running-config",
      "erase startup-config",
      "reload",
      "copy running-config startup-config"
    ],
    "correct": [
      3
    ],
    "explanation": "Saving preserves configuration across reboot.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-638",
    "topic": "services",
    "question": "What is the purpose of an SSH host key?",
    "options": [
      "Determine VLAN priority",
      "Choose OSPF path",
      "Authenticate the server's identity to clients",
      "Assign a DHCP lease"
    ],
    "correct": [
      2
    ],
    "explanation": "Host keys help clients verify the SSH server.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-639",
    "topic": "services",
    "question": "Which IOS command sets the SSH protocol to version 2?",
    "options": [
      "ip domain-name ssh2",
      "ip ssh version 2",
      "transport input 2",
      "ssh server vty 2"
    ],
    "correct": [
      1
    ],
    "explanation": "The global command selects SSHv2.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-640",
    "topic": "services",
    "question": "Which feature commonly allows a network device to resolve hostnames for its own CLI commands?",
    "options": [
      "ip name-server",
      "ip dhcp pool only",
      "switchport mode access",
      "ip nat inside"
    ],
    "correct": [
      0
    ],
    "explanation": "ip name-server configures DNS resolvers for the device.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-641",
    "topic": "services",
    "question": "What is the purpose of a DHCP lease time?",
    "options": [
      "Control TCP retransmissions",
      "Set DNS record priority",
      "Control STP convergence",
      "Specify how long an address allocation remains valid"
    ],
    "correct": [
      3
    ],
    "explanation": "A lease is valid for a specified period.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-642",
    "topic": "security",
    "question": "Which IOS global command starts a named extended IPv4 ACL called WEB?",
    "options": [
      "ip access-group WEB extended",
      "ip acl WEB in",
      "ip access-list extended WEB",
      "access-list extended WEB"
    ],
    "correct": [
      2
    ],
    "explanation": "Named extended ACL configuration uses ip access-list extended.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-643",
    "topic": "security",
    "question": "Which IOS ACL command permits HTTPS from any source to host 192.0.2.8?",
    "options": [
      "permit ip any host 192.0.2.8 eq 443",
      "permit tcp any host 192.0.2.8 eq 443",
      "permit udp any host 192.0.2.8 eq 443",
      "permit tcp host 192.0.2.8 any eq 443"
    ],
    "correct": [
      1
    ],
    "explanation": "TCP destination port 443 matches HTTPS to the given host.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-644",
    "topic": "security",
    "question": "In an extended ACL, what does eq 22 after the destination address mean?",
    "options": [
      "Match destination port 22",
      "Match source port 22",
      "Match VLAN 22",
      "Match IP protocol number 22"
    ],
    "correct": [
      0
    ],
    "explanation": "Port operator position determines source or destination matching.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-645",
    "topic": "security",
    "question": "What is the purpose of an ACL sequence number?",
    "options": [
      "Specify TCP sequence number",
      "Set NAT timeout",
      "Define interface MTU",
      "Control entry ordering and allow editing"
    ],
    "correct": [
      3
    ],
    "explanation": "Sequence numbers define ACE ordering.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-646",
    "topic": "security",
    "question": "Which IOS command applies an access-class to inbound VTY sessions?",
    "options": [
      "switchport access-class 10",
      "ip route 10 in",
      "access-class 10 in",
      "ip access-group 10 in"
    ],
    "correct": [
      2
    ],
    "explanation": "VTY lines use access-class for access restrictions.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-647",
    "topic": "security",
    "question": "What does inbound ACL direction mean on a router interface?",
    "options": [
      "Traffic across all interfaces regardless of direction",
      "Traffic entering that interface from the attached network",
      "Traffic leaving toward the attached network",
      "Traffic only from router itself"
    ],
    "correct": [
      1
    ],
    "explanation": "Inbound refers to packets arriving at the interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-648",
    "topic": "security",
    "question": "What does outbound ACL direction mean on a router interface?",
    "options": [
      "Traffic exiting that interface toward its attached network",
      "Traffic entering that interface",
      "Traffic before every route lookup",
      "Console login traffic only"
    ],
    "correct": [
      0
    ],
    "explanation": "Outbound refers to packets leaving the interface.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-649",
    "topic": "security",
    "question": "Which wildcard bit means ignore the corresponding address bit?",
    "options": [
      "0",
      "Either depending on VLAN",
      "Only 255 in every octet",
      "1"
    ],
    "correct": [
      3
    ],
    "explanation": "Wildcard ones are don't-care bits.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-650",
    "topic": "security",
    "question": "What is a stateless ACL's limitation compared with a stateful firewall?",
    "options": [
      "It always encrypts payloads",
      "It requires no rules",
      "It does not inherently track connection state",
      "It cannot match IP addresses"
    ],
    "correct": [
      2
    ],
    "explanation": "Stateless filtering evaluates packet fields without a session table.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-651",
    "topic": "security",
    "question": "What does the established keyword match in a traditional Cisco TCP ACL?",
    "options": [
      "Verified TLS sessions",
      "TCP packets with ACK or RST set",
      "All UDP replies",
      "Only SYN without ACK"
    ],
    "correct": [
      1
    ],
    "explanation": "The keyword checks flags, not full connection state.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-652",
    "topic": "security",
    "question": "Which ACL entry matches ICMP echo requests to any destination from any source?",
    "options": [
      "permit icmp any any echo",
      "permit tcp any any echo",
      "permit icmp any any echo-reply",
      "permit ip any any eq echo"
    ],
    "correct": [
      0
    ],
    "explanation": "ICMP echo identifies the request message type.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-653",
    "topic": "security",
    "question": "Which attack involves forging ARP mappings to redirect local traffic?",
    "options": [
      "DNS recursion",
      "OSPF summarization",
      "DHCP renewal",
      "ARP spoofing"
    ],
    "correct": [
      3
    ],
    "explanation": "Forged ARP messages can poison neighbor caches.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-654",
    "topic": "security",
    "question": "Which attack attempts to exhaust a switch's dynamic MAC table?",
    "options": [
      "NTP synchronization",
      "VLAN pruning",
      "MAC flooding",
      "ARP aging"
    ],
    "correct": [
      2
    ],
    "explanation": "MAC flooding introduces many source addresses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-655",
    "topic": "security",
    "question": "Which attack attempts to consume available DHCP leases?",
    "options": [
      "TCP termination",
      "DHCP starvation",
      "OSPF adjacency formation",
      "DNS zone transfer"
    ],
    "correct": [
      1
    ],
    "explanation": "Starvation consumes the address pool through requests.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-656",
    "topic": "security",
    "question": "Which attack uses a fraudulent DHCP server to supply bad network settings?",
    "options": [
      "Rogue DHCP",
      "MAC aging",
      "Link aggregation",
      "Route summarization"
    ],
    "correct": [
      0
    ],
    "explanation": "Rogue servers may advertise malicious gateway or DNS settings.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-657",
    "topic": "security",
    "question": "What is the role of a DHCP snooping rate limit?",
    "options": [
      "Set interface physical speed",
      "Limit all DNS responses",
      "Set OSPF hello timers",
      "Limit DHCP packet rates on selected interfaces"
    ],
    "correct": [
      3
    ],
    "explanation": "Rate limits can mitigate DHCP abuse.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-658",
    "topic": "security",
    "question": "Which command enables DHCP snooping globally on IOS?",
    "options": [
      "ip arp inspection trust",
      "switchport port-security",
      "ip dhcp snooping",
      "ip dhcp relay"
    ],
    "correct": [
      2
    ],
    "explanation": "Global snooping must be enabled along with relevant VLANs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-659",
    "topic": "security",
    "question": "Which command enables DHCP snooping for VLAN 20 on IOS?",
    "options": [
      "switchport dhcp snooping vlan 20",
      "ip dhcp snooping vlan 20",
      "ip dhcp snooping trust vlan 20",
      "ip helper-address vlan 20"
    ],
    "correct": [
      1
    ],
    "explanation": "The VLAN command selects protected VLANs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-660",
    "topic": "security",
    "question": "Which command displays learned DHCP snooping bindings?",
    "options": [
      "show ip dhcp snooping binding",
      "show ip dhcp pool",
      "show ip nat translations",
      "show ip ospf neighbor"
    ],
    "correct": [
      0
    ],
    "explanation": "Bindings include MAC, IP, VLAN and interface information.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-661",
    "topic": "security",
    "question": "Which IOS command enables Dynamic ARP Inspection for VLAN 20?",
    "options": [
      "ip arp inspection trust vlan 20",
      "arp inspection global 20",
      "ip dhcp snooping vlan 20",
      "ip arp inspection vlan 20"
    ],
    "correct": [
      3
    ],
    "explanation": "DAI is enabled per VLAN.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-662",
    "topic": "security",
    "question": "Which interface command marks a DAI-trusted interface?",
    "options": [
      "switchport port-security trust",
      "arp access-list trust",
      "ip arp inspection trust",
      "ip dhcp snooping trust only"
    ],
    "correct": [
      2
    ],
    "explanation": "DAI has its own trust setting.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-663",
    "topic": "security",
    "question": "What may be needed for DAI to validate static-address hosts without DHCP bindings?",
    "options": [
      "Enable PAT",
      "ARP ACL or appropriate static binding support",
      "Disable IP routing",
      "Change OSPF area"
    ],
    "correct": [
      1
    ],
    "explanation": "DAI needs a trusted validation source for non-DHCP hosts.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-664",
    "topic": "security",
    "question": "What is IP Source Guard intended to prevent?",
    "options": [
      "Source IP spoofing on Layer 2 access ports",
      "OSPF area mismatch",
      "DNS caching",
      "EtherChannel hashing"
    ],
    "correct": [
      0
    ],
    "explanation": "IP Source Guard filters traffic based on permitted source bindings.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-665",
    "topic": "security",
    "question": "Which command enables ordinary switchport port security?",
    "options": [
      "ip port-security",
      "port-security global enable",
      "switchport security mode trunk",
      "switchport port-security"
    ],
    "correct": [
      3
    ],
    "explanation": "Port security is enabled in interface configuration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-666",
    "topic": "security",
    "question": "Which command limits a port to two secure MAC addresses?",
    "options": [
      "mac address-table aging-time 2",
      "switchport access vlan 2",
      "switchport port-security maximum 2",
      "switchport port-security violation 2"
    ],
    "correct": [
      2
    ],
    "explanation": "Maximum sets the allowed secure MAC count.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-667",
    "topic": "security",
    "question": "Which command configures sticky secure MAC learning?",
    "options": [
      "switchport mode sticky",
      "switchport port-security mac-address sticky",
      "switchport port-security maximum sticky",
      "mac address-table static sticky"
    ],
    "correct": [
      1
    ],
    "explanation": "Sticky learning adds secure addresses to running configuration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-668",
    "topic": "security",
    "question": "What is the usual default maximum number of secure MAC addresses on a Cisco port with port security enabled?",
    "options": [
      "1",
      "2",
      "10",
      "128"
    ],
    "correct": [
      0
    ],
    "explanation": "The usual IOS default maximum is one secure MAC.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-669",
    "topic": "security",
    "question": "Which command displays port-security violations and status for Gi1/0/1?",
    "options": [
      "show ip interface brief gi1/0/1",
      "show spanning-tree root",
      "show ip dhcp binding",
      "show port-security interface gi1/0/1"
    ],
    "correct": [
      3
    ],
    "explanation": "Port-security interface output reports violation details.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-670",
    "topic": "security",
    "question": "What does an 802.1X supplicant represent?",
    "options": [
      "Switch port authenticator",
      "DHCP relay",
      "Endpoint requesting authenticated access",
      "RADIUS authentication server"
    ],
    "correct": [
      2
    ],
    "explanation": "The supplicant is the client-side authentication entity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-671",
    "topic": "security",
    "question": "What does an 802.1X authenticator commonly represent?",
    "options": [
      "NTP master",
      "Switch or AP enforcing access",
      "Endpoint password manager",
      "DNS resolver"
    ],
    "correct": [
      1
    ],
    "explanation": "The authenticator controls network access and exchanges authentication messages.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-672",
    "topic": "security",
    "question": "Which UDP port commonly carries RADIUS authentication requests?",
    "options": [
      "1812",
      "1813",
      "49",
      "514"
    ],
    "correct": [
      0
    ],
    "explanation": "RADIUS authentication commonly uses UDP 1812.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-673",
    "topic": "security",
    "question": "Which UDP port commonly carries RADIUS accounting requests?",
    "options": [
      "1812",
      "49",
      "123",
      "1813"
    ],
    "correct": [
      3
    ],
    "explanation": "RADIUS accounting commonly uses UDP 1813.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-674",
    "topic": "security",
    "question": "Which AAA method uses an external centralized service for device access control?",
    "options": [
      "ARP",
      "STP",
      "TACACS+",
      "Local console only"
    ],
    "correct": [
      2
    ],
    "explanation": "TACACS+ provides centralized AAA.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-675",
    "topic": "security",
    "question": "What does authentication establish?",
    "options": [
      "Network topology",
      "Claimed identity",
      "Allowed commands only",
      "Log retention policy"
    ],
    "correct": [
      1
    ],
    "explanation": "Authentication verifies identity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-676",
    "topic": "security",
    "question": "What is an example of something you are in MFA?",
    "options": [
      "Fingerprint",
      "Password",
      "Smart card",
      "Security token"
    ],
    "correct": [
      0
    ],
    "explanation": "Biometrics are inherence factors.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-677",
    "topic": "security",
    "question": "What is an example of a possession factor?",
    "options": [
      "Password",
      "PIN",
      "Security question",
      "Hardware token"
    ],
    "correct": [
      3
    ],
    "explanation": "A physical token is something the user possesses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-678",
    "topic": "security",
    "question": "What is a brute-force password attack?",
    "options": [
      "A DNS zone transfer",
      "An OSPF election",
      "Repeated attempts to guess credentials",
      "A normal password reset"
    ],
    "correct": [
      2
    ],
    "explanation": "Brute force tests candidate credentials.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-679",
    "topic": "security",
    "question": "What is a denial-of-service attack intended to affect?",
    "options": [
      "VLAN numbering",
      "Availability",
      "Only confidentiality",
      "Only nonrepudiation"
    ],
    "correct": [
      1
    ],
    "explanation": "DoS attempts to disrupt legitimate access to services.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-680",
    "topic": "security",
    "question": "Which CIA triad property protects information from unauthorized disclosure?",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Accounting"
    ],
    "correct": [
      0
    ],
    "explanation": "Confidentiality limits disclosure.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-681",
    "topic": "security",
    "question": "Which CIA triad property protects information against unauthorized modification?",
    "options": [
      "Confidentiality",
      "Availability",
      "Authentication only",
      "Integrity"
    ],
    "correct": [
      3
    ],
    "explanation": "Integrity preserves correctness and prevents unauthorized changes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-682",
    "topic": "security",
    "question": "Which CIA triad property ensures services remain accessible when needed?",
    "options": [
      "Integrity",
      "Authorization",
      "Availability",
      "Confidentiality"
    ],
    "correct": [
      2
    ],
    "explanation": "Availability concerns timely legitimate access.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-683",
    "topic": "security",
    "question": "What is social engineering?",
    "options": [
      "Encrypting packets",
      "Manipulating people to bypass security",
      "Changing route metrics",
      "Negotiating LACP"
    ],
    "correct": [
      1
    ],
    "explanation": "Social engineering targets human trust and behavior.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-684",
    "topic": "security",
    "question": "What is a security policy's main purpose?",
    "options": [
      "Define required rules and expectations for protecting assets",
      "Guarantee no vulnerabilities",
      "Replace authentication",
      "Automatically configure every device"
    ],
    "correct": [
      0
    ],
    "explanation": "Policies establish organizational requirements.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-685",
    "topic": "security",
    "question": "What is the benefit of network segmentation?",
    "options": [
      "Eliminate all malware",
      "Make every host publicly accessible",
      "Remove need for routing",
      "Limit unnecessary connectivity and contain compromise"
    ],
    "correct": [
      3
    ],
    "explanation": "Segmentation constrains lateral access and broadcast domains.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-686",
    "topic": "security",
    "question": "Which security control provides an additional barrier if a password is stolen?",
    "options": [
      "LACP active mode",
      "DNS cache",
      "MFA",
      "Longer DHCP lease"
    ],
    "correct": [
      2
    ],
    "explanation": "MFA requires another independent factor.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-687",
    "topic": "security",
    "question": "What is a purpose of security awareness training?",
    "options": [
      "Configure trunk interfaces",
      "Help users recognize and report suspicious activity",
      "Replace technical controls entirely",
      "Remove all passwords"
    ],
    "correct": [
      1
    ],
    "explanation": "Training reduces human susceptibility to threats.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-688",
    "topic": "security",
    "question": "What does a VPN tunnel encapsulate?",
    "options": [
      "Traffic between VPN endpoints",
      "Only DHCP offers",
      "Only switch BPDUs",
      "Only DNS PTR records"
    ],
    "correct": [
      0
    ],
    "explanation": "VPN tunnels carry protected traffic over another network.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-689",
    "topic": "security",
    "question": "Which IPsec protocol commonly provides payload confidentiality?",
    "options": [
      "AH",
      "ARP",
      "GRE alone",
      "ESP"
    ],
    "correct": [
      3
    ],
    "explanation": "ESP can encrypt IP payloads.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-690",
    "topic": "security",
    "question": "Which IPsec component negotiates security associations and keys?",
    "options": [
      "CDP",
      "DHCP",
      "IKE",
      "LACP"
    ],
    "correct": [
      2
    ],
    "explanation": "IKE establishes keying material and security associations.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-691",
    "topic": "security",
    "question": "What is the difference between a remote-access and site-to-site VPN?",
    "options": [
      "Both are VLAN protocols",
      "Remote access connects individual clients; site-to-site connects networks",
      "Remote access never encrypts",
      "Site-to-site connects only single users"
    ],
    "correct": [
      1
    ],
    "explanation": "The endpoint roles differ.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-692",
    "topic": "security",
    "question": "Which older wireless encryption protocol is considered insecure and obsolete?",
    "options": [
      "WEP",
      "WPA3-Personal",
      "WPA2 with AES-CCMP",
      "WPA3-Enterprise"
    ],
    "correct": [
      0
    ],
    "explanation": "WEP has fundamental cryptographic weaknesses.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-693",
    "topic": "security",
    "question": "Which encryption mechanism is associated with WPA2 using AES?",
    "options": [
      "TKIP only",
      "WEP RC4",
      "PAP",
      "CCMP"
    ],
    "correct": [
      3
    ],
    "explanation": "CCMP uses AES for protected wireless frames.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-694",
    "topic": "security",
    "question": "What does a wireless captive portal commonly provide?",
    "options": [
      "OSPF routing election",
      "EtherChannel negotiation",
      "Web-based access or acceptance workflow",
      "Guaranteed radio encryption"
    ],
    "correct": [
      2
    ],
    "explanation": "Captive portals control initial access but do not themselves guarantee link encryption.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-695",
    "topic": "security",
    "question": "What is the purpose of a local username secret on IOS?",
    "options": [
      "Configure SNMP trap destination",
      "Configure a local account with a hashed password",
      "Set an interface IP address",
      "Define OSPF neighbor"
    ],
    "correct": [
      1
    ],
    "explanation": "username secret stores a hashed credential.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-696",
    "topic": "security",
    "question": "Which VTY command uses the local username database for login?",
    "options": [
      "login local",
      "login authentication none",
      "transport output ssh",
      "enable secret"
    ],
    "correct": [
      0
    ],
    "explanation": "login local uses configured local users.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-697",
    "topic": "security",
    "question": "What is the limitation of IOS service password-encryption's traditional type 7 encoding?",
    "options": [
      "It disables all passwords",
      "It provides AES-256 TLS",
      "It creates an SSH key",
      "It is reversible obfuscation, not strong hashing"
    ],
    "correct": [
      3
    ],
    "explanation": "Type 7 is easily reversible and not strong protection.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-698",
    "topic": "automation",
    "question": "Which REST characteristic means each request contains information needed to process it?",
    "options": [
      "Route redistribution",
      "Port security",
      "Statelessness",
      "Layer 2 switching"
    ],
    "correct": [
      2
    ],
    "explanation": "Stateless requests do not rely on server-side client session context.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-699",
    "topic": "automation",
    "question": "What does a REST URI usually identify?",
    "options": [
      "A radio frequency",
      "A resource",
      "A physical MAC table",
      "An OSPF router ID only"
    ],
    "correct": [
      1
    ],
    "explanation": "URIs identify API resources.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-700",
    "topic": "automation",
    "question": "Which HTTP method is safe and normally idempotent?",
    "options": [
      "GET",
      "POST",
      "PATCH always",
      "CONNECT"
    ],
    "correct": [
      0
    ],
    "explanation": "GET retrieves resources without intended state change.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-701",
    "topic": "automation",
    "question": "Which HTTP method is defined as idempotent but not safe?",
    "options": [
      "POST",
      "CONNECT",
      "PATCH always",
      "DELETE"
    ],
    "correct": [
      3
    ],
    "explanation": "Repeating DELETE has the same intended resource-removal effect.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-702",
    "topic": "automation",
    "question": "Which HTTP status indicates malformed or otherwise invalid client request?",
    "options": [
      "503",
      "302",
      "400",
      "200"
    ],
    "correct": [
      2
    ],
    "explanation": "400 is Bad Request.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-703",
    "topic": "automation",
    "question": "Which HTTP status indicates internal server error?",
    "options": [
      "401",
      "500",
      "404",
      "201"
    ],
    "correct": [
      1
    ],
    "explanation": "500 denotes a server-side failure.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-704",
    "topic": "automation",
    "question": "Which HTTP status indicates service temporarily unavailable?",
    "options": [
      "503",
      "201",
      "204",
      "401"
    ],
    "correct": [
      0
    ],
    "explanation": "503 represents temporary unavailability.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-705",
    "topic": "automation",
    "question": "Which HTTP status indicates a rate limit has been exceeded?",
    "options": [
      "204",
      "301",
      "404",
      "429"
    ],
    "correct": [
      3
    ],
    "explanation": "429 means Too Many Requests.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-706",
    "topic": "automation",
    "question": "Which HTTP status indicates a resource conflict?",
    "options": [
      "201",
      "202",
      "409",
      "200"
    ],
    "correct": [
      2
    ],
    "explanation": "409 indicates a conflict with current resource state.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-707",
    "topic": "automation",
    "question": "Which HTTP status indicates a successful ordinary request?",
    "options": [
      "403",
      "200",
      "400",
      "500"
    ],
    "correct": [
      1
    ],
    "explanation": "200 OK denotes success.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-708",
    "topic": "automation",
    "question": "Which HTTP header commonly carries a bearer access token?",
    "options": [
      "Authorization",
      "Content-Length",
      "Date",
      "Host"
    ],
    "correct": [
      0
    ],
    "explanation": "Bearer tokens are commonly placed in the Authorization header.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-709",
    "topic": "automation",
    "question": "What is a key reason to avoid hardcoding API credentials in scripts?",
    "options": [
      "Improve Ethernet speed",
      "Reduce OSPF metric",
      "Change VLAN identifiers",
      "Prevent accidental exposure in source control"
    ],
    "correct": [
      3
    ],
    "explanation": "Secrets in code can be leaked and reused.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-710",
    "topic": "automation",
    "question": "What should an API client generally do when receiving HTTP 429 with Retry-After?",
    "options": [
      "Delete the resource",
      "Ignore authentication forever",
      "Respect the indicated delay before retrying",
      "Retry continuously without delay"
    ],
    "correct": [
      2
    ],
    "explanation": "Retry-After can tell clients when to retry.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-711",
    "topic": "automation",
    "question": "What is API pagination?",
    "options": [
      "Increase Ethernet MTU",
      "Retrieve a large result set in separate pages",
      "Encrypt every response",
      "Convert IP address to MAC"
    ],
    "correct": [
      1
    ],
    "explanation": "Pagination limits response size and requires retrieving additional pages.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-712",
    "topic": "automation",
    "question": "Why use HTTPS instead of HTTP for network management APIs?",
    "options": [
      "Protect credentials and data in transit",
      "Automatically grant admin privileges",
      "Eliminate need for API authentication",
      "Guarantee correct configuration"
    ],
    "correct": [
      0
    ],
    "explanation": "TLS protects transport confidentiality and integrity.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-713",
    "topic": "automation",
    "question": "What is a JSON object?",
    "options": [
      "Ordered array only",
      "Ethernet frame",
      "Binary routing table",
      "Collection of name-value pairs"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON objects use curly braces and string keys.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-714",
    "topic": "automation",
    "question": "Which literal represents JSON null?",
    "options": [
      "NULL",
      "undefined",
      "null",
      "None"
    ],
    "correct": [
      2
    ],
    "explanation": "JSON null is lowercase null.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-715",
    "topic": "automation",
    "question": "Which JSON value is a string?",
    "options": [
      "null",
      "\"20\"",
      "20",
      "true"
    ],
    "correct": [
      1
    ],
    "explanation": "Double quotes denote a string.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-716",
    "topic": "automation",
    "question": "Which JSON syntax represents an empty object?",
    "options": [
      "{}",
      "[]",
      "()",
      "<>"
    ],
    "correct": [
      0
    ],
    "explanation": "Curly braces enclose object members.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-717",
    "topic": "automation",
    "question": "Which JSON syntax represents an empty array?",
    "options": [
      "{}",
      "()",
      "\"\"",
      "[]"
    ],
    "correct": [
      3
    ],
    "explanation": "Square brackets enclose array elements.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-718",
    "topic": "automation",
    "question": "Which JSON construct can hold values of different types?",
    "options": [
      "Only booleans",
      "Only null",
      "Array",
      "Only numbers"
    ],
    "correct": [
      2
    ],
    "explanation": "JSON arrays may contain mixed JSON value types.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-719",
    "topic": "automation",
    "question": "What is invalid in strict JSON?",
    "options": [
      "A boolean value",
      "A trailing comma after the final member",
      "A nested object",
      "An array of strings"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON disallows trailing commas.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-720",
    "topic": "automation",
    "question": "Which tool is commonly agentless and uses SSH or APIs to manage devices?",
    "options": [
      "Ansible",
      "STP",
      "Wireshark",
      "TFTP"
    ],
    "correct": [
      0
    ],
    "explanation": "Ansible can manage systems without installing a dedicated agent.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-721",
    "topic": "automation",
    "question": "What is an Ansible inventory used for?",
    "options": [
      "Store OSPF LSAs",
      "Assign Ethernet frame tags",
      "Replace SSH authentication",
      "Define managed hosts and groups"
    ],
    "correct": [
      3
    ],
    "explanation": "Inventory identifies targets and associated variables.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-722",
    "topic": "automation",
    "question": "What is an Ansible playbook used for?",
    "options": [
      "Allocate public DNS zones automatically",
      "Act as physical patch panel",
      "Describe automation tasks for managed hosts",
      "Capture Ethernet frames"
    ],
    "correct": [
      2
    ],
    "explanation": "Playbooks declare plays and tasks.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-723",
    "topic": "automation",
    "question": "What is a Terraform provider?",
    "options": [
      "A JSON array",
      "Plugin interacting with a target platform API",
      "A physical router",
      "An Ethernet frame"
    ],
    "correct": [
      1
    ],
    "explanation": "Providers implement resource and data-source operations.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-724",
    "topic": "automation",
    "question": "What does terraform plan primarily do?",
    "options": [
      "Preview proposed infrastructure changes",
      "Apply changes automatically by default",
      "Delete all state",
      "Configure a switch console directly"
    ],
    "correct": [
      0
    ],
    "explanation": "Plan shows proposed changes before application.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-725",
    "topic": "automation",
    "question": "What does terraform apply primarily do?",
    "options": [
      "Only format files",
      "Only list provider versions",
      "Always destroy resources",
      "Execute approved planned infrastructure changes"
    ],
    "correct": [
      3
    ],
    "explanation": "Apply performs infrastructure operations.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-726",
    "topic": "automation",
    "question": "What is the role of Terraform state?",
    "options": [
      "Replace network device running configuration",
      "Act as DHCP server",
      "Track managed infrastructure and resource relationships",
      "Store all Ethernet frames"
    ],
    "correct": [
      2
    ],
    "explanation": "State associates configured resources with real objects.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-727",
    "topic": "automation",
    "question": "What is a benefit of testing automation in a lab first?",
    "options": [
      "Remove need for monitoring",
      "Identify errors before production deployment",
      "Guarantee production has no risk",
      "Eliminate change approvals"
    ],
    "correct": [
      1
    ],
    "explanation": "Preproduction testing reduces operational risk.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-728",
    "topic": "automation",
    "question": "What is a configuration drift example?",
    "options": [
      "Device settings changed outside the intended automation workflow",
      "A normal unchanged plan",
      "A successful DNS lookup",
      "A stable routing adjacency"
    ],
    "correct": [
      0
    ],
    "explanation": "Drift is divergence from intended configuration.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-729",
    "topic": "automation",
    "question": "What is a rollback plan's purpose?",
    "options": [
      "Ignore failed changes",
      "Always delete the network",
      "Avoid maintaining backups",
      "Restore a known-good state if a change causes problems"
    ],
    "correct": [
      3
    ],
    "explanation": "Rollback reduces recovery risk.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-730",
    "topic": "automation",
    "question": "What is a template in network automation?",
    "options": [
      "An OSPF area",
      "A DHCP lease",
      "Reusable configuration structure with variable inputs",
      "Physical network cable"
    ],
    "correct": [
      2
    ],
    "explanation": "Templates produce consistent configurations from inputs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-731",
    "topic": "automation",
    "question": "Which practice makes automated configuration changes easier to audit?",
    "options": [
      "Disabling monitoring",
      "Version control and change logs",
      "Hardcoding secrets",
      "Deleting previous configurations"
    ],
    "correct": [
      1
    ],
    "explanation": "Change history supports review and accountability.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-732",
    "topic": "automation",
    "question": "What is the management plane responsible for?",
    "options": [
      "Device administration, monitoring and configuration",
      "Ordinary transit packet forwarding only",
      "Physical cabling",
      "Wireless modulation"
    ],
    "correct": [
      0
    ],
    "explanation": "The management plane supports operational access.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-733",
    "topic": "automation",
    "question": "What is a forwarding information base (FIB) primarily used for?",
    "options": [
      "Store passwords",
      "Manage DNS records",
      "Collect syslog messages",
      "Efficient packet forwarding decisions"
    ],
    "correct": [
      3
    ],
    "explanation": "The FIB contains forwarding information derived from routing and other inputs.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-734",
    "topic": "automation",
    "question": "What is a routing information base (RIB) primarily used for?",
    "options": [
      "Track DHCP leases only",
      "Configure Ethernet duplex",
      "Hold routing information selected or considered by control plane",
      "Store wireless encryption keys"
    ],
    "correct": [
      2
    ],
    "explanation": "The RIB contains route information.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-735",
    "topic": "automation",
    "question": "In controller-based networks, must all user packets pass through the controller?",
    "options": [
      "Only if DHCP is used",
      "No, forwarding can remain distributed",
      "Yes, always",
      "Only if IPv6"
    ],
    "correct": [
      1
    ],
    "explanation": "Controllers coordinate policy and control without necessarily carrying data traffic.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-736",
    "topic": "automation",
    "question": "Which architecture separates logical control functions from forwarding functions?",
    "options": [
      "Software-defined networking",
      "Unmanaged hub networking",
      "Traditional patch panel",
      "Point-to-point copper only"
    ],
    "correct": [
      0
    ],
    "explanation": "SDN separates or abstracts control from the forwarding plane.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-737",
    "topic": "automation",
    "question": "What is a network fabric?",
    "options": [
      "A single DNS record",
      "Only a console cable",
      "A password policy",
      "Interconnected network infrastructure providing connectivity and policy"
    ],
    "correct": [
      3
    ],
    "explanation": "A fabric provides structured connectivity across network nodes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-738",
    "topic": "automation",
    "question": "What is an endpoint identifier used for in many overlay designs?",
    "options": [
      "Define DNS TTL",
      "Set interface duplex",
      "Identify a logical endpoint independently of transport location",
      "Represent an Ethernet cable length"
    ],
    "correct": [
      2
    ],
    "explanation": "Overlays can separate endpoint identity from physical location.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-739",
    "topic": "automation",
    "question": "What is a network intent model?",
    "options": [
      "A physical cabling diagram only",
      "Express desired outcomes rather than only individual device commands",
      "A fixed MAC address table",
      "A random sequence of CLI commands"
    ],
    "correct": [
      1
    ],
    "explanation": "Intent describes desired network behavior or policy.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-740",
    "topic": "automation",
    "question": "What is telemetry used for?",
    "options": [
      "Collect operational measurements and state",
      "Allocate VLAN IDs by itself",
      "Encrypt all traffic",
      "Replace routing protocols"
    ],
    "correct": [
      0
    ],
    "explanation": "Telemetry provides visibility into performance and health.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-741",
    "topic": "automation",
    "question": "Which AI application can identify unusual patterns in interface metrics?",
    "options": [
      "DHCP relay",
      "STP election",
      "Static NAT",
      "Anomaly detection"
    ],
    "correct": [
      3
    ],
    "explanation": "Anomaly detection flags deviations from learned normal behavior.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-742",
    "topic": "automation",
    "question": "What is a potential limitation of predictive models?",
    "options": [
      "They cannot use historical data",
      "They always configure routers directly",
      "Predictions can be inaccurate when conditions change",
      "Predictions are guaranteed correct"
    ],
    "correct": [
      2
    ],
    "explanation": "Models depend on data quality and changing conditions.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-743",
    "topic": "automation",
    "question": "What is a useful human review step for AI-generated ACLs?",
    "options": [
      "Ignore test results",
      "Validate matching logic, order and intended traffic flows",
      "Deploy without checking",
      "Remove implicit deny assumptions"
    ],
    "correct": [
      1
    ],
    "explanation": "Generated rules require technical verification.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-744",
    "topic": "automation",
    "question": "What is an example of machine learning classification in network operations?",
    "options": [
      "Label observed traffic patterns into categories",
      "Manually set a VLAN number",
      "Create a cable label",
      "Run a static route command"
    ],
    "correct": [
      0
    ],
    "explanation": "Classification assigns observations to learned categories.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-745",
    "topic": "automation",
    "question": "Why should sensitive network configurations not be sent to unapproved AI services?",
    "options": [
      "They always disable switches",
      "They prevent DHCP operation",
      "They change Ethernet frame sizes",
      "They may expose confidential addresses, credentials or topology"
    ],
    "correct": [
      3
    ],
    "explanation": "Data handling and organizational policy matter.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-746",
    "topic": "access",
    "question": "SW1 connects to SW2 via a trunk. VLAN 40 is present and allowed on SW1 but absent from SW2's VLAN database. Which action restores Layer 2 forwarding for VLAN 40?",
    "options": [
      "Configure a default route on SW2",
      "Configure VLAN 40 as native on SW1",
      "Create VLAN 40 on SW2",
      "Change SW1 to access mode"
    ],
    "correct": [
      2
    ],
    "explanation": "Both switches need an active VLAN and a forwarding trunk carrying it.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-747",
    "topic": "access",
    "question": "A phone and PC share an access port. The phone supports voice VLAN tagging. Which TWO commands establish data VLAN 10 and voice VLAN 20?",
    "options": [
      "ip route 10.0.0.0 255.0.0.0",
      "switchport access vlan 10",
      "switchport voice vlan 20",
      "switchport trunk native vlan 20"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "The access VLAN carries ordinary untagged PC traffic; the voice VLAN identifies tagged phone traffic.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-748",
    "topic": "access",
    "question": "Two redundant trunks connect switches. What TWO observations support a healthy per-VLAN spanning-tree topology?",
    "options": [
      "A single elected root per instance",
      "An alternate port discarding redundant traffic",
      "Every redundant path forwards simultaneously without a bundle",
      "Every non-root bridge has two root ports in the same instance"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "STP elects one root per instance and can block redundant paths.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-749",
    "topic": "access",
    "question": "A switchport configured as an edge port connects to another switch accidentally. Which TWO actions are appropriate?",
    "options": [
      "Remove edge configuration if it is an intended switch uplink",
      "Disable spanning tree on all switches",
      "Ignore received BPDUs",
      "Investigate the unexpected switch connection"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "Switch uplinks should participate in normal STP, and unintended bridges should be investigated.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-750",
    "topic": "access",
    "question": "Which TWO conditions can prevent LACP members from bundling correctly?",
    "options": [
      "Different interface descriptions",
      "Different remote interface numbers",
      "Incompatible switchport settings",
      "Different configured member speeds on platforms requiring equal speeds"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "Bundle members require compatible Layer 2 and physical settings.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-751",
    "topic": "access",
    "question": "A client can associate to a WLAN but fails 802.1X authentication. Which TWO should be checked first?",
    "options": [
      "Ethernet MAC aging on an unrelated VLAN",
      "RADIUS reachability from the authenticator",
      "Client EAP configuration and credentials",
      "OSPF router ID of an unrelated WAN router"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Enterprise authentication depends on the authentication path and compatible EAP credentials.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-752",
    "topic": "access",
    "question": "Which TWO factors affect wireless channel reuse planning?",
    "options": [
      "Channel width",
      "Co-channel interference",
      "IPv4 administrative distance",
      "DHCP lease length"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Width and overlapping coverage affect spectrum reuse.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-753",
    "topic": "access",
    "question": "A trunk carries VLANs 10 and 20, and its native VLAN is 99 on both ends. Which statement is correct under default native VLAN tagging behavior?",
    "options": [
      "All frames are untagged",
      "VLAN 10 is always native",
      "Native VLAN 99 automatically permits all VLANs",
      "VLAN 10 and 20 user frames are tagged"
    ],
    "correct": [
      3
    ],
    "explanation": "Non-native VLANs are identified by 802.1Q tags.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-754",
    "topic": "access",
    "question": "An access port is configured for VLAN 20. Its connected ordinary PC sends an untagged frame. Which VLAN is assigned?",
    "options": [
      "The trunk native VLAN on another interface",
      "4095",
      "20",
      "1 regardless of configuration"
    ],
    "correct": [
      2
    ],
    "explanation": "The ingress access port assigns untagged traffic to its access VLAN.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-755",
    "topic": "access",
    "question": "A switch learns two hosts in different VLANs. Can their traffic be forwarded between VLANs using only ordinary Layer 2 bridging?",
    "options": [
      "Yes, if CDP is enabled",
      "No, Layer 3 forwarding is needed",
      "Yes, if both MACs are known",
      "Yes, if both are full duplex"
    ],
    "correct": [
      1
    ],
    "explanation": "VLANs are distinct Layer 2 domains; communication requires routing or an equivalent Layer 3 function.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-756",
    "topic": "access",
    "question": "Which TWO are typical ways to implement inter-VLAN routing?",
    "options": [
      "Router subinterfaces over a trunk",
      "Layer 3 switch SVIs with routing enabled",
      "A passive patch panel",
      "PortFast alone"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Both subinterfaces and SVIs provide Layer 3 interfaces for VLANs.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-757",
    "topic": "access",
    "question": "Which command changes a supported multilayer switch interface from switchport to routed port?",
    "options": [
      "no ip routing",
      "switchport mode access",
      "spanning-tree portfast",
      "no switchport"
    ],
    "correct": [
      3
    ],
    "explanation": "A routed port can then receive its own IP address.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-758",
    "topic": "access",
    "question": "A port-channel configured as a trunk has two physical members. Where should shared logical trunk settings ordinarily be applied?",
    "options": [
      "Loopback interface",
      "Console line",
      "Port-channel interface",
      "Only one arbitrary member"
    ],
    "correct": [
      2
    ],
    "explanation": "Common logical configuration belongs on the port-channel interface, with compatible members.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-759",
    "topic": "access",
    "question": "A switch has no MAC entry for a unicast destination. Does the unknown unicast flood cross into an unrelated VLAN?",
    "options": [
      "No",
      "Yes"
    ],
    "correct": [
      0
    ],
    "explanation": "Layer 2 flooding is scoped to the VLAN.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-760",
    "topic": "access",
    "question": "An AP's management VLAN and a client's WLAN VLAN must always be identical.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Management and client traffic can use distinct VLANs.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-761",
    "topic": "services",
    "question": "A DHCP client broadcasts Discover on VLAN 30, but its server resides in VLAN 100. What feature on the VLAN 30 gateway enables communication?",
    "options": [
      "Static NAT for each client",
      "PortFast",
      "OSPF passive interface only",
      "DHCP relay"
    ],
    "correct": [
      3
    ],
    "explanation": "Relay forwards client broadcasts to a configured server.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-762",
    "topic": "services",
    "question": "Clients receive IP addresses but no default gateway from a Cisco DHCP pool. Which setting should be investigated?",
    "options": [
      "lease only",
      "network mask only",
      "default-router",
      "dns-server"
    ],
    "correct": [
      2
    ],
    "explanation": "The default-router pool setting supplies the gateway option.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-763",
    "topic": "services",
    "question": "A host can resolve a DNS A record but cannot establish TCP 443 to that returned IPv4 address. What does the successful DNS lookup demonstrate?",
    "options": [
      "TLS authentication succeeded",
      "Name resolution succeeded, but application connectivity remains unproven",
      "TCP 443 must be open",
      "Every route is valid in both directions"
    ],
    "correct": [
      1
    ],
    "explanation": "DNS resolution does not prove transport or application reachability.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-764",
    "topic": "services",
    "question": "A DNS query response is truncated. Which transport can classic DNS use to obtain the complete response?",
    "options": [
      "TCP port 53",
      "TCP port 22",
      "UDP port 67",
      "UDP port 123"
    ],
    "correct": [
      0
    ],
    "explanation": "DNS supports TCP, including fallback for truncated UDP responses.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-765",
    "topic": "services",
    "question": "Which TWO information fields are commonly needed to troubleshoot NAT on an IOS router?",
    "options": [
      "Translation table and matching rule",
      "STP bridge priority of every LAN switch",
      "Wireless SSID broadcast status",
      "Inside/outside interface assignments"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "NAT depends on direction, matching and actual translations.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-766",
    "topic": "services",
    "question": "An inside source NAT ACL matches 10.0.0.0/24, but the client is 10.0.1.25. What is the likely result for that rule?",
    "options": [
      "The client's address becomes the native VLAN",
      "The router changes its DHCP lease",
      "The client does not match for translation",
      "The ACL automatically expands to a /16"
    ],
    "correct": [
      2
    ],
    "explanation": "The source is outside the selected /24.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-767",
    "topic": "services",
    "question": "A router uses ip nat inside source list 1 interface Gi0/0 overload. What does interface Gi0/0 identify?",
    "options": [
      "The DNS server interface on the client",
      "The interface address used for translation",
      "The only possible inside source MAC",
      "The OSPF area number"
    ],
    "correct": [
      1
    ],
    "explanation": "Interface overload uses the specified interface's address as the translated address.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-768",
    "topic": "services",
    "question": "Which TWO are common QoS metrics for real-time voice?",
    "options": [
      "Delay",
      "Jitter",
      "STP bridge ID",
      "DHCP pool name"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Delay and variation in delay are important to voice quality.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-769",
    "topic": "services",
    "question": "A QoS policer permits 10 Mbps but traffic exceeds that rate. Which TWO are possible configured actions for excess traffic?",
    "options": [
      "Remark packets",
      "Increase the physical circuit speed",
      "Assign a new IPv6 prefix",
      "Drop packets"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "Policers can drop or remark out-of-profile packets.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-770",
    "topic": "services",
    "question": "A shaping queue continuously receives more traffic than its configured rate. What can happen if its finite buffer fills?",
    "options": [
      "The router automatically buys more bandwidth",
      "All packets become higher priority",
      "Packets may be dropped",
      "The queue becomes infinite"
    ],
    "correct": [
      2
    ],
    "explanation": "Shaping buffers bursts, but finite buffers can overflow.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-771",
    "topic": "services",
    "question": "Which TWO benefits does authenticated, encrypted SNMPv3 provide compared with SNMPv2c?",
    "options": [
      "Unlimited bandwidth",
      "Message authentication",
      "Message privacy",
      "Automatic IP routing"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "SNMPv3 authPriv supports authentication and encryption.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-772",
    "topic": "services",
    "question": "Which TWO should be configured for reliable centralized log timestamps?",
    "options": [
      "A synchronized time source",
      "Consistent timestamp settings",
      "A common VLAN ID on all routers",
      "The same MAC address on all devices"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Consistent clocks and timestamp formats support event correlation.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-773",
    "topic": "services",
    "question": "An NTP client is synchronized to a stratum 2 server. In the normal hierarchy, what stratum will the client report?",
    "options": [
      "1",
      "0",
      "16",
      "3"
    ],
    "correct": [
      3
    ],
    "explanation": "A synchronized downstream client is one stratum below its selected upstream server.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-774",
    "topic": "services",
    "question": "SSH encrypts the session between an administrator and the network device.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "SSH provides an encrypted transport for remote administration.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-775",
    "topic": "services",
    "question": "Dynamic NAT without overload can always translate more simultaneous distinct inside addresses than the size of its address pool.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Ordinary dynamic one-to-one NAT has a finite pool of available global addresses.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-776",
    "topic": "security",
    "question": "An ACL contains deny tcp any host 192.0.2.10 eq 22 followed by permit ip any any. What happens to TCP packets destined for 192.0.2.10 port 22?",
    "options": [
      "Denied",
      "Permitted by the later entry",
      "Translated by NAT automatically",
      "Matched only if source port is 22"
    ],
    "correct": [
      0
    ],
    "explanation": "First match wins; the specific deny applies before the general permit.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-777",
    "topic": "security",
    "question": "An ACL contains permit ip any any followed by deny tcp any any eq 23. Why is the deny ineffective for ordinary IPv4 TCP traffic?",
    "options": [
      "TCP port 23 is reserved for OSPF",
      "Deny entries are never supported",
      "ACL sequence is evaluated from bottom up",
      "The earlier permit matches first"
    ],
    "correct": [
      3
    ],
    "explanation": "The broad permit shadows the later deny.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-778",
    "topic": "security",
    "question": "Which TWO ACEs can be used to allow ordinary DNS traffic to a specified resolver, assuming both DNS transports are required?",
    "options": [
      "Permit only TCP destination port 22",
      "Permit only UDP destination port 67",
      "Permit UDP destination port 53",
      "Permit TCP destination port 53"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "DNS commonly uses UDP and can also use TCP.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-779",
    "topic": "security",
    "question": "Which TWO practices reduce exposure of management interfaces?",
    "options": [
      "Reuse public default passwords",
      "Restrict management source networks",
      "Use authenticated encrypted management protocols",
      "Permit all internet traffic to VTY"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Restricting access and using encrypted authentication reduces exposure.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-780",
    "topic": "security",
    "question": "A port-security interface permits one MAC and has learned a PC. A different source MAC arrives in shutdown violation mode. What is expected?",
    "options": [
      "Port becomes err-disabled",
      "New MAC always replaces old MAC",
      "VLAN becomes a routed network",
      "The router changes its OSPF cost"
    ],
    "correct": [
      0
    ],
    "explanation": "Shutdown mode disables the port upon a violation.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-781",
    "topic": "security",
    "question": "Which TWO should be verified before enabling DAI on a VLAN with static-IP devices?",
    "options": [
      "Correct trust configuration on infrastructure links",
      "OSPF DR priority on every access port",
      "Identical hostnames on all clients",
      "A valid source of IP-to-MAC bindings for static devices"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "DAI requires valid bindings or configured exceptions and proper trust boundaries.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-782",
    "topic": "security",
    "question": "A legitimate DHCP server's replies arrive on an untrusted snooping port. What is the likely result?",
    "options": [
      "The port becomes an OSPF neighbor",
      "The server receives a new VLAN ID",
      "Server replies are dropped",
      "All replies are permitted by default"
    ],
    "correct": [
      2
    ],
    "explanation": "Snooping blocks server-originated messages on untrusted ports.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-783",
    "topic": "security",
    "question": "Which TWO are distinct functions of IPsec?",
    "options": [
      "Resolve hostnames through DNS",
      "Authenticate protected traffic where configured",
      "Encrypt protected traffic where configured",
      "Assign VLAN IDs to access ports"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "IPsec supports confidentiality and integrity/authentication depending on the chosen protection.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-784",
    "topic": "security",
    "question": "Which TWO actions help reduce the impact of stolen administrative credentials?",
    "options": [
      "Enforce MFA",
      "Restrict administrative privileges",
      "Disable account audit logs",
      "Share credentials across all devices"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "MFA and least privilege constrain credential misuse.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-785",
    "topic": "security",
    "question": "Which TWO are examples of physical security controls?",
    "options": [
      "Controlled access to server rooms",
      "OSPF authentication",
      "TLS certificate validation",
      "Locked network cabinet"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "Physical controls limit physical access to equipment.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-786",
    "topic": "security",
    "question": "Which TWO are good password management practices?",
    "options": [
      "Reuse one password across administrators",
      "Store plaintext passwords in public repositories",
      "Use unique strong passwords",
      "Store secrets in an approved password manager"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "Unique passwords and secure storage reduce credential exposure.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-787",
    "topic": "security",
    "question": "A WPA2-Enterprise network and a WPA2-Personal network can use different authentication mechanisms while both use AES-CCMP.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "Enterprise and personal authentication differ while both can use CCMP.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-788",
    "topic": "security",
    "question": "A stateful firewall and a traditional stateless ACL inherently maintain identical connection state.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Traditional ACLs do not maintain a full session state table.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-789",
    "topic": "automation",
    "question": "An API GET request returns HTTP 401. Which TWO should be investigated?",
    "options": [
      "Whether the access token is valid or expired",
      "The Ethernet native VLAN on an unrelated switch",
      "Whether an unrelated DNS MX record exists",
      "Whether credentials are present"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "401 commonly indicates missing or invalid authentication.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-790",
    "topic": "automation",
    "question": "An authenticated API client receives HTTP 403 when editing a resource. What should be checked first?",
    "options": [
      "Whether IPv6 uses broadcast",
      "Whether DHCP uses TCP",
      "Whether the identity has permission for that action",
      "Whether GET always creates resources"
    ],
    "correct": [
      2
    ],
    "explanation": "403 commonly means the server refuses the operation despite understanding it.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-791",
    "topic": "automation",
    "question": "A network API returns HTTP 201 after a successful POST. What does this indicate?",
    "options": [
      "The server is temporarily unavailable",
      "A resource was created",
      "Authentication failed",
      "The resource was deleted"
    ],
    "correct": [
      1
    ],
    "explanation": "201 is the Created response status.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-792",
    "topic": "automation",
    "question": "A JSON response contains {\"interfaces\":[{\"name\":\"Gi0/1\",\"enabled\":true}]}. What is the type of interfaces?",
    "options": [
      "Array",
      "Boolean",
      "String",
      "Number"
    ],
    "correct": [
      0
    ],
    "explanation": "The value enclosed in square brackets is an array.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-793",
    "topic": "automation",
    "question": "A JSON response contains {\"interfaces\":[{\"name\":\"Gi0/1\",\"enabled\":true}]}. What is the first array element?",
    "options": [
      "A string",
      "A boolean",
      "An integer",
      "An object"
    ],
    "correct": [
      3
    ],
    "explanation": "The first element is enclosed by curly braces and contains named properties.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-794",
    "topic": "automation",
    "question": "Which TWO are valid JSON objects?",
    "options": [
      "{vlan:10}",
      "{'enabled':false}",
      "{\"vlan\":10}",
      "{\"enabled\":false}"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "JSON object keys require double quotes, and numbers and booleans are valid values.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-795",
    "topic": "automation",
    "question": "Which TWO values are distinct valid JSON types?",
    "options": [
      "NaN",
      "null",
      "false",
      "undefined"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "JSON supports null and boolean literals.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-796",
    "topic": "automation",
    "question": "An engineer wants repeatable device configuration changes and reviewable history. Which TWO practices help?",
    "options": [
      "Maintain templates in version control",
      "Test automation against a lab or staging environment",
      "Hardcode all passwords in templates",
      "Apply unreviewed changes directly to production"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Version control and testing improve consistency and traceability.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-797",
    "topic": "automation",
    "question": "A controller changes network policy while switches continue forwarding user packets locally. Which statement best explains this?",
    "options": [
      "All data must traverse the controller",
      "The network cannot use IP",
      "The switch has no data plane",
      "Control and forwarding functions can be separated"
    ],
    "correct": [
      3
    ],
    "explanation": "Centralized control can coexist with distributed forwarding.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-798",
    "topic": "automation",
    "question": "Which TWO are typical benefits of a network overlay?",
    "options": [
      "Eliminating the need for an underlay",
      "Guaranteeing zero latency",
      "Logical segmentation independent of physical links",
      "Consistent logical connectivity over a routed transport"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "Overlays provide logical connectivity on top of a functioning transport.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-799",
    "topic": "automation",
    "question": "Which TWO tasks should occur before deploying AI-generated network changes?",
    "options": [
      "Disable all monitoring",
      "Validate syntax and expected behavior",
      "Review security and operational impact",
      "Assume the output is authoritative"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Generated content requires technical review and testing.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-800",
    "topic": "automation",
    "question": "Terraform and Ansible always require an agent installed on every managed network device.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "Both can interact with supported targets through remote interfaces without a dedicated target agent.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-801",
    "topic": "automation",
    "question": "An API response may include a JSON array containing both strings and numbers.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "JSON arrays may contain mixed types.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-802",
    "topic": "connectivity",
    "question": "Two routers have OSPF area 0 on the same Ethernet link, but one interface is passive. What is expected?",
    "options": [
      "Both routers automatically disable OSPF globally",
      "The passive router becomes DR",
      "No adjacency forms across that link",
      "A full adjacency forms without hellos"
    ],
    "correct": [
      2
    ],
    "explanation": "Passive interfaces do not send OSPF hellos.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-803",
    "topic": "connectivity",
    "question": "An OSPF adjacency fails after one side changes its area from 0 to 1. Which correction is appropriate?",
    "options": [
      "Enable port security",
      "Configure matching area IDs for the link",
      "Set identical router IDs",
      "Change the local process IDs to match only"
    ],
    "correct": [
      1
    ],
    "explanation": "Ordinary neighbors must agree on area.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-804",
    "topic": "connectivity",
    "question": "Which TWO commands help investigate OSPF adjacency problems on IOS?",
    "options": [
      "show ip ospf neighbor",
      "show ip ospf interface",
      "show ip nat translations",
      "show port-security address"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Neighbor and interface output reveal state, timers, area and network type.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-805",
    "topic": "connectivity",
    "question": "An OSPF router learns two intra-area routes to the same prefix with equal total cost. What may IOS install when ECMP is enabled and within limits?",
    "options": [
      "Neither next hop",
      "Only the path with a lower source MAC",
      "Always the route received most recently",
      "Both next hops"
    ],
    "correct": [
      3
    ],
    "explanation": "Equal-cost routes can be installed together.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-806",
    "topic": "connectivity",
    "question": "A primary static route has AD 1 and a backup route to the same prefix has AD 200. The primary becomes unusable and the backup next hop remains reachable. What happens?",
    "options": [
      "The backup must change its AD to zero",
      "OSPF is automatically enabled",
      "Backup may become installed",
      "Both routes are permanently discarded"
    ],
    "correct": [
      2
    ],
    "explanation": "The floating route becomes preferred among usable remaining sources.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-807",
    "topic": "connectivity",
    "question": "Which TWO inputs determine the basic OSPF interface cost when not explicitly configured?",
    "options": [
      "STP priority",
      "Reference bandwidth",
      "Interface bandwidth",
      "DHCP lease duration"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Cost is calculated from reference bandwidth divided by interface bandwidth.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-808",
    "topic": "connectivity",
    "question": "An IPv4 router forwards a packet with TTL 1. What normally occurs?",
    "options": [
      "The router drops it and may send ICMP Time Exceeded",
      "It forwards it with TTL 0",
      "It resets TTL to 64",
      "It changes TTL to an OSPF cost"
    ],
    "correct": [
      0
    ],
    "explanation": "Forwarding would exhaust the TTL, preventing further forwarding.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-809",
    "topic": "connectivity",
    "question": "Which TWO routes are most specific for a single destination address in their respective IP versions?",
    "options": [
      "IPv6 /128",
      "IPv4 /0",
      "IPv6 /64",
      "IPv4 /32"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "A full-length prefix matches exactly one address.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-810",
    "topic": "connectivity",
    "question": "A router's IPv4 routing table contains no default route. Can it still forward traffic to destinations with installed matching routes?",
    "options": [
      "Yes",
      "No"
    ],
    "correct": [
      0
    ],
    "explanation": "A default route is unnecessary for destinations with explicit matching routes.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-811",
    "topic": "connectivity",
    "question": "An OSPF process ID has global significance and must be unique across every router.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "The OSPF process ID is local; router IDs identify routers.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-812",
    "topic": "fundamentals",
    "question": "Which TWO are examples of IPv6 multicast addresses?",
    "options": [
      "FF02::1",
      "FF02::2",
      "FE80::1",
      "2001:db8::1"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "IPv6 multicast addresses begin with FF.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-813",
    "topic": "fundamentals",
    "question": "Which TWO are ordinary private IPv4 address ranges?",
    "options": [
      "192.168.0.0/16",
      "100.64.0.0/10",
      "169.254.0.0/16",
      "10.0.0.0/8"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "RFC 1918 includes 10/8 and 192.168/16; shared and link-local space are separate.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-814",
    "topic": "fundamentals",
    "question": "Which TWO are TCP header fields?",
    "options": [
      "Ethernet FCS",
      "IPv4 TTL",
      "Sequence number",
      "Acknowledgment number"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "TCP uses sequence and acknowledgment numbers.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-815",
    "topic": "fundamentals",
    "question": "Which TWO are ordinary benefits of full-duplex switched Ethernet?",
    "options": [
      "Automatic IP address assignment",
      "Simultaneous transmission and reception",
      "No CSMA/CD collisions on the full-duplex link",
      "Unlimited frame size"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Full duplex allows simultaneous two-way transmission without collision contention.",
    "difficulty": "hard",
    "type": "multi"
  },
  {
    "id": "ccna-816",
    "topic": "fundamentals",
    "question": "A host with IPv4 address 192.0.2.10/24 needs to reach 192.0.2.200. Which destination does it ARP for assuming a normal directly connected subnet?",
    "options": [
      "192.0.2.200",
      "Its default gateway only",
      "192.0.2.255",
      "192.0.2.0"
    ],
    "correct": [
      0
    ],
    "explanation": "Both addresses are in the same /24, so the host resolves its peer directly.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-817",
    "topic": "fundamentals",
    "question": "A host with IPv4 address 192.0.2.10/24 needs to reach 198.51.100.20 via gateway 192.0.2.1. Which address does it ARP for?",
    "options": [
      "198.51.100.20",
      "192.0.2.255",
      "198.51.100.0",
      "192.0.2.1"
    ],
    "correct": [
      3
    ],
    "explanation": "The next hop for off-subnet traffic is the local default gateway.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-818",
    "topic": "fundamentals",
    "question": "An IPv6 router fragments forwarded packets whenever they exceed the outbound MTU.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      1
    ],
    "explanation": "IPv6 fragmentation is performed by sources, not forwarding routers.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-819",
    "topic": "fundamentals",
    "question": "An Ethernet broadcast frame can be forwarded through multiple switches in the same VLAN.",
    "options": [
      "True",
      "False"
    ],
    "correct": [
      0
    ],
    "explanation": "Layer 2 broadcasts may traverse forwarding links within their VLAN.",
    "difficulty": "hard",
    "type": "tf"
  },
  {
    "id": "ccna-820",
    "topic": "access",
    "question": "For VLAN 100, SW-A has configured STP priority 8192 and MAC 0000.0000.0001; SW-B has priority 4096 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-821",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 100,101,102. Which IOS command removes only VLAN 101 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 101",
      "switchport access vlan 101",
      "no vlan 101",
      "switchport trunk allowed vlan remove 101"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-822",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.32.0.0/26?",
    "options": [
      "permit host 10.32.0.0",
      "permit 10.32.0.0 0.0.0.255",
      "permit 10.32.0.0 0.0.0.63",
      "permit 10.32.0.0 255.255.255.192"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-823",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.32.0.0/24 to host 192.0.2.10 on destination port 22?",
    "options": [
      "permit tcp 10.32.0.0 0.0.0.255 eq 22 host 192.0.2.10",
      "permit tcp 10.32.0.0 0.0.0.255 host 192.0.2.10 eq 22",
      "permit udp 10.32.0.0 0.0.0.255 host 192.0.2.10 eq 22",
      "permit tcp host 192.0.2.10 10.32.0.0 0.0.0.255 eq 22"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-824",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.16.0.0/16 via next hop A (AD 10) and B (AD 15). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-825",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/0 has configured bandwidth 10 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "101",
      "200",
      "1",
      "100"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-826",
    "topic": "connectivity",
    "question": "R1 has 10.32.0.0/16 via A, 10.32.64.0/18 via B, 10.32.80.0/20 via C and a default via D. Where will destination 10.32.80.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-827",
    "topic": "services",
    "question": "A DHCP pool has 64 eligible host addresses before exclusions. 4 are excluded, and 10 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "49",
      "50",
      "54",
      "60"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 64 − 4 − 10 = 50.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-828",
    "topic": "services",
    "question": "Device R1 is configured to send syslog messages at severity 0 (emergency) and more severe. Which message is included?",
    "options": [
      "0 (emergency)",
      "1 (alert)",
      "2 (critical)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-829",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW1\",\"vlans\":[200,201,202],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "200",
      "202",
      "203",
      "201"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-830",
    "topic": "access",
    "question": "For VLAN 101, SW-A has configured STP priority 12288 and MAC 0000.0000.0001; SW-B has priority 8192 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-831",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 101,102,103. Which IOS command removes only VLAN 102 without replacing the entire list?",
    "options": [
      "no vlan 102",
      "switchport trunk allowed vlan remove 102",
      "switchport trunk allowed vlan 102",
      "switchport access vlan 102"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-832",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.36.0.32/27?",
    "options": [
      "permit 10.36.0.32 0.0.0.31",
      "permit 10.36.0.32 255.255.255.224",
      "permit host 10.36.0.32",
      "permit 10.36.0.32 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-833",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.36.0.0/24 to host 192.0.2.11 on destination port 443?",
    "options": [
      "permit udp 10.36.0.0 0.0.0.255 host 192.0.2.11 eq 443",
      "permit tcp host 192.0.2.11 10.36.0.0 0.0.0.255 eq 443",
      "permit tcp 10.36.0.0 0.0.0.255 eq 443 host 192.0.2.11",
      "permit tcp 10.36.0.0 0.0.0.255 host 192.0.2.11 eq 443"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-834",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.17.0.0/16 via next hop A (AD 13) and B (AD 18). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-835",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/1 has configured bandwidth 20 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "50",
      "51",
      "100"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-836",
    "topic": "connectivity",
    "question": "R1 has 10.36.0.0/16 via A, 10.36.64.0/18 via B, 10.36.80.0/20 via C and a default via D. Where will destination 10.36.81.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-837",
    "topic": "services",
    "question": "A DHCP pool has 66 eligible host addresses before exclusions. 5 are excluded, and 11 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "55",
      "61",
      "49",
      "50"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 66 − 5 − 11 = 50.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-838",
    "topic": "services",
    "question": "Device R2 is configured to send syslog messages at severity 1 (alert) and more severe. Which message is included?",
    "options": [
      "3 (error)",
      "None, syslog thresholds disable logging",
      "0 (emergency)",
      "2 (critical)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-839",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW2\",\"vlans\":[201,202,203],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "204",
      "202",
      "201",
      "203"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-840",
    "topic": "access",
    "question": "For VLAN 102, SW-A has configured STP priority 16384 and MAC 0000.0000.0001; SW-B has priority 12288 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-841",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 102,103,104. Which IOS command removes only VLAN 103 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 103",
      "switchport access vlan 103",
      "no vlan 103",
      "switchport trunk allowed vlan remove 103"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-842",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.40.0.32/28?",
    "options": [
      "permit host 10.40.0.32",
      "permit 10.40.0.32 0.0.0.255",
      "permit 10.40.0.32 0.0.0.15",
      "permit 10.40.0.32 255.255.255.240"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-843",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.40.0.0/24 to host 192.0.2.12 on destination port 80?",
    "options": [
      "permit tcp 10.40.0.0 0.0.0.255 eq 80 host 192.0.2.12",
      "permit tcp 10.40.0.0 0.0.0.255 host 192.0.2.12 eq 80",
      "permit udp 10.40.0.0 0.0.0.255 host 192.0.2.12 eq 80",
      "permit tcp host 192.0.2.12 10.40.0.0 0.0.0.255 eq 80"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-844",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.18.0.0/16 via next hop A (AD 16) and B (AD 21). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-845",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/2 has configured bandwidth 40 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "26",
      "50",
      "1",
      "25"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-846",
    "topic": "connectivity",
    "question": "R1 has 10.40.0.0/16 via A, 10.40.64.0/18 via B, 10.40.80.0/20 via C and a default via D. Where will destination 10.40.82.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-847",
    "topic": "services",
    "question": "A DHCP pool has 68 eligible host addresses before exclusions. 6 are excluded, and 12 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "49",
      "50",
      "56",
      "62"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 68 − 6 − 12 = 50.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-848",
    "topic": "services",
    "question": "Device R3 is configured to send syslog messages at severity 2 (critical) and more severe. Which message is included?",
    "options": [
      "1 (alert)",
      "3 (error)",
      "4 (warning)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-849",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW3\",\"vlans\":[202,203,204],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "202",
      "204",
      "205",
      "203"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-850",
    "topic": "access",
    "question": "For VLAN 103, SW-A has configured STP priority 20480 and MAC 0000.0000.0001; SW-B has priority 16384 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-851",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 103,104,105. Which IOS command removes only VLAN 104 without replacing the entire list?",
    "options": [
      "no vlan 104",
      "switchport trunk allowed vlan remove 104",
      "switchport trunk allowed vlan 104",
      "switchport access vlan 104"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-852",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.44.0.24/29?",
    "options": [
      "permit 10.44.0.24 0.0.0.7",
      "permit 10.44.0.24 255.255.255.248",
      "permit host 10.44.0.24",
      "permit 10.44.0.24 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-853",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.44.0.0/24 to host 192.0.2.13 on destination port 25?",
    "options": [
      "permit udp 10.44.0.0 0.0.0.255 host 192.0.2.13 eq 25",
      "permit tcp host 192.0.2.13 10.44.0.0 0.0.0.255 eq 25",
      "permit tcp 10.44.0.0 0.0.0.255 eq 25 host 192.0.2.13",
      "permit tcp 10.44.0.0 0.0.0.255 host 192.0.2.13 eq 25"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-854",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.19.0.0/16 via next hop A (AD 19) and B (AD 24). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-855",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/3 has configured bandwidth 100 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "10",
      "11",
      "20"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-856",
    "topic": "connectivity",
    "question": "R1 has 10.44.0.0/16 via A, 10.44.64.0/18 via B, 10.44.80.0/20 via C and a default via D. Where will destination 10.44.83.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-857",
    "topic": "services",
    "question": "A DHCP pool has 70 eligible host addresses before exclusions. 7 are excluded, and 13 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "57",
      "63",
      "49",
      "50"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 70 − 7 − 13 = 50.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-858",
    "topic": "services",
    "question": "Device R4 is configured to send syslog messages at severity 3 (error) and more severe. Which message is included?",
    "options": [
      "5 (notification)",
      "None, syslog thresholds disable logging",
      "2 (critical)",
      "4 (warning)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-859",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW4\",\"vlans\":[203,204,205],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "206",
      "204",
      "203",
      "205"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-860",
    "topic": "access",
    "question": "For VLAN 104, SW-A has configured STP priority 8192 and MAC 0000.0000.0001; SW-B has priority 4096 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-861",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 104,105,106. Which IOS command removes only VLAN 105 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 105",
      "switchport access vlan 105",
      "no vlan 105",
      "switchport trunk allowed vlan remove 105"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-862",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.48.0.0/26?",
    "options": [
      "permit host 10.48.0.0",
      "permit 10.48.0.0 0.0.0.255",
      "permit 10.48.0.0 0.0.0.63",
      "permit 10.48.0.0 255.255.255.192"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-863",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.48.0.0/24 to host 192.0.2.14 on destination port 22?",
    "options": [
      "permit tcp 10.48.0.0 0.0.0.255 eq 22 host 192.0.2.14",
      "permit tcp 10.48.0.0 0.0.0.255 host 192.0.2.14 eq 22",
      "permit udp 10.48.0.0 0.0.0.255 host 192.0.2.14 eq 22",
      "permit tcp host 192.0.2.14 10.48.0.0 0.0.0.255 eq 22"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-864",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.20.0.0/16 via next hop A (AD 22) and B (AD 27). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-865",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/4 has configured bandwidth 10 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "101",
      "200",
      "1",
      "100"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-866",
    "topic": "connectivity",
    "question": "R1 has 10.48.0.0/16 via A, 10.48.64.0/18 via B, 10.48.80.0/20 via C and a default via D. Where will destination 10.48.84.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-867",
    "topic": "services",
    "question": "A DHCP pool has 72 eligible host addresses before exclusions. 4 are excluded, and 14 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "53",
      "54",
      "58",
      "68"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 72 − 4 − 14 = 54.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-868",
    "topic": "services",
    "question": "Device R5 is configured to send syslog messages at severity 4 (warning) and more severe. Which message is included?",
    "options": [
      "3 (error)",
      "5 (notification)",
      "6 (informational)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-869",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW5\",\"vlans\":[204,205,206],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "204",
      "206",
      "207",
      "205"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-870",
    "topic": "access",
    "question": "For VLAN 105, SW-A has configured STP priority 12288 and MAC 0000.0000.0001; SW-B has priority 8192 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-871",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 105,106,107. Which IOS command removes only VLAN 106 without replacing the entire list?",
    "options": [
      "no vlan 106",
      "switchport trunk allowed vlan remove 106",
      "switchport trunk allowed vlan 106",
      "switchport access vlan 106"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-872",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.52.0.32/27?",
    "options": [
      "permit 10.52.0.32 0.0.0.31",
      "permit 10.52.0.32 255.255.255.224",
      "permit host 10.52.0.32",
      "permit 10.52.0.32 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-873",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.52.0.0/24 to host 192.0.2.15 on destination port 443?",
    "options": [
      "permit udp 10.52.0.0 0.0.0.255 host 192.0.2.15 eq 443",
      "permit tcp host 192.0.2.15 10.52.0.0 0.0.0.255 eq 443",
      "permit tcp 10.52.0.0 0.0.0.255 eq 443 host 192.0.2.15",
      "permit tcp 10.52.0.0 0.0.0.255 host 192.0.2.15 eq 443"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-874",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.21.0.0/16 via next hop A (AD 25) and B (AD 30). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-875",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/5 has configured bandwidth 20 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "50",
      "51",
      "100"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-876",
    "topic": "connectivity",
    "question": "R1 has 10.52.0.0/16 via A, 10.52.64.0/18 via B, 10.52.80.0/20 via C and a default via D. Where will destination 10.52.85.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-877",
    "topic": "services",
    "question": "A DHCP pool has 74 eligible host addresses before exclusions. 5 are excluded, and 15 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "59",
      "69",
      "53",
      "54"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 74 − 5 − 15 = 54.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-878",
    "topic": "services",
    "question": "Device R6 is configured to send syslog messages at severity 5 (notification) and more severe. Which message is included?",
    "options": [
      "7 (debugging)",
      "None, syslog thresholds disable logging",
      "4 (warning)",
      "6 (informational)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-879",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW6\",\"vlans\":[205,206,207],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "208",
      "206",
      "205",
      "207"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-880",
    "topic": "access",
    "question": "For VLAN 106, SW-A has configured STP priority 16384 and MAC 0000.0000.0001; SW-B has priority 12288 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-881",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 106,107,108. Which IOS command removes only VLAN 107 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 107",
      "switchport access vlan 107",
      "no vlan 107",
      "switchport trunk allowed vlan remove 107"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-882",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.56.0.32/28?",
    "options": [
      "permit host 10.56.0.32",
      "permit 10.56.0.32 0.0.0.255",
      "permit 10.56.0.32 0.0.0.15",
      "permit 10.56.0.32 255.255.255.240"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-883",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.56.0.0/24 to host 192.0.2.16 on destination port 80?",
    "options": [
      "permit tcp 10.56.0.0 0.0.0.255 eq 80 host 192.0.2.16",
      "permit tcp 10.56.0.0 0.0.0.255 host 192.0.2.16 eq 80",
      "permit udp 10.56.0.0 0.0.0.255 host 192.0.2.16 eq 80",
      "permit tcp host 192.0.2.16 10.56.0.0 0.0.0.255 eq 80"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-884",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.22.0.0/16 via next hop A (AD 28) and B (AD 33). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-885",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/6 has configured bandwidth 40 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "26",
      "50",
      "1",
      "25"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-886",
    "topic": "connectivity",
    "question": "R1 has 10.56.0.0/16 via A, 10.56.64.0/18 via B, 10.56.80.0/20 via C and a default via D. Where will destination 10.56.86.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-887",
    "topic": "services",
    "question": "A DHCP pool has 76 eligible host addresses before exclusions. 6 are excluded, and 16 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "53",
      "54",
      "60",
      "70"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 76 − 6 − 16 = 54.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-888",
    "topic": "services",
    "question": "Device R7 is configured to send syslog messages at severity 6 (informational) and more severe. Which message is included?",
    "options": [
      "5 (notification)",
      "7 (debugging)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-889",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW7\",\"vlans\":[206,207,208],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "206",
      "208",
      "209",
      "207"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-890",
    "topic": "access",
    "question": "For VLAN 107, SW-A has configured STP priority 20480 and MAC 0000.0000.0001; SW-B has priority 16384 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-891",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 107,108,109. Which IOS command removes only VLAN 108 without replacing the entire list?",
    "options": [
      "no vlan 108",
      "switchport trunk allowed vlan remove 108",
      "switchport trunk allowed vlan 108",
      "switchport access vlan 108"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-892",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.60.0.24/29?",
    "options": [
      "permit 10.60.0.24 0.0.0.7",
      "permit 10.60.0.24 255.255.255.248",
      "permit host 10.60.0.24",
      "permit 10.60.0.24 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-893",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.60.0.0/24 to host 192.0.2.17 on destination port 25?",
    "options": [
      "permit udp 10.60.0.0 0.0.0.255 host 192.0.2.17 eq 25",
      "permit tcp host 192.0.2.17 10.60.0.0 0.0.0.255 eq 25",
      "permit tcp 10.60.0.0 0.0.0.255 eq 25 host 192.0.2.17",
      "permit tcp 10.60.0.0 0.0.0.255 host 192.0.2.17 eq 25"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-894",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.23.0.0/16 via next hop A (AD 31) and B (AD 36). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-895",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/7 has configured bandwidth 100 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "10",
      "11",
      "20"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-896",
    "topic": "connectivity",
    "question": "R1 has 10.60.0.0/16 via A, 10.60.64.0/18 via B, 10.60.80.0/20 via C and a default via D. Where will destination 10.60.87.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-897",
    "topic": "services",
    "question": "A DHCP pool has 78 eligible host addresses before exclusions. 7 are excluded, and 17 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "61",
      "71",
      "53",
      "54"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 78 − 7 − 17 = 54.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-898",
    "topic": "services",
    "question": "Device R8 is configured to send syslog messages at severity 0 (emergency) and more severe. Which message is included?",
    "options": [
      "2 (critical)",
      "None, syslog thresholds disable logging",
      "0 (emergency)",
      "1 (alert)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-899",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW8\",\"vlans\":[207,208,209],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "210",
      "208",
      "207",
      "209"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-900",
    "topic": "access",
    "question": "For VLAN 108, SW-A has configured STP priority 8192 and MAC 0000.0000.0001; SW-B has priority 4096 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-901",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 108,109,110. Which IOS command removes only VLAN 109 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 109",
      "switchport access vlan 109",
      "no vlan 109",
      "switchport trunk allowed vlan remove 109"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-902",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.64.0.0/26?",
    "options": [
      "permit host 10.64.0.0",
      "permit 10.64.0.0 0.0.0.255",
      "permit 10.64.0.0 0.0.0.63",
      "permit 10.64.0.0 255.255.255.192"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-903",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.64.0.0/24 to host 192.0.2.18 on destination port 22?",
    "options": [
      "permit tcp 10.64.0.0 0.0.0.255 eq 22 host 192.0.2.18",
      "permit tcp 10.64.0.0 0.0.0.255 host 192.0.2.18 eq 22",
      "permit udp 10.64.0.0 0.0.0.255 host 192.0.2.18 eq 22",
      "permit tcp host 192.0.2.18 10.64.0.0 0.0.0.255 eq 22"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-904",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.24.0.0/16 via next hop A (AD 34) and B (AD 39). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-905",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/8 has configured bandwidth 10 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "101",
      "200",
      "1",
      "100"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-906",
    "topic": "connectivity",
    "question": "R1 has 10.64.0.0/16 via A, 10.64.64.0/18 via B, 10.64.80.0/20 via C and a default via D. Where will destination 10.64.88.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-907",
    "topic": "services",
    "question": "A DHCP pool has 80 eligible host addresses before exclusions. 4 are excluded, and 18 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "57",
      "58",
      "62",
      "76"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 80 − 4 − 18 = 58.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-908",
    "topic": "services",
    "question": "Device R9 is configured to send syslog messages at severity 1 (alert) and more severe. Which message is included?",
    "options": [
      "0 (emergency)",
      "2 (critical)",
      "3 (error)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-909",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW9\",\"vlans\":[208,209,210],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "208",
      "210",
      "211",
      "209"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-910",
    "topic": "access",
    "question": "For VLAN 109, SW-A has configured STP priority 12288 and MAC 0000.0000.0001; SW-B has priority 8192 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-911",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 109,110,111. Which IOS command removes only VLAN 110 without replacing the entire list?",
    "options": [
      "no vlan 110",
      "switchport trunk allowed vlan remove 110",
      "switchport trunk allowed vlan 110",
      "switchport access vlan 110"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-912",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.68.0.32/27?",
    "options": [
      "permit 10.68.0.32 0.0.0.31",
      "permit 10.68.0.32 255.255.255.224",
      "permit host 10.68.0.32",
      "permit 10.68.0.32 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-913",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.68.0.0/24 to host 192.0.2.19 on destination port 443?",
    "options": [
      "permit udp 10.68.0.0 0.0.0.255 host 192.0.2.19 eq 443",
      "permit tcp host 192.0.2.19 10.68.0.0 0.0.0.255 eq 443",
      "permit tcp 10.68.0.0 0.0.0.255 eq 443 host 192.0.2.19",
      "permit tcp 10.68.0.0 0.0.0.255 host 192.0.2.19 eq 443"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-914",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.25.0.0/16 via next hop A (AD 37) and B (AD 42). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-915",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/9 has configured bandwidth 20 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "50",
      "51",
      "100"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-916",
    "topic": "connectivity",
    "question": "R1 has 10.68.0.0/16 via A, 10.68.64.0/18 via B, 10.68.80.0/20 via C and a default via D. Where will destination 10.68.89.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-917",
    "topic": "services",
    "question": "A DHCP pool has 82 eligible host addresses before exclusions. 5 are excluded, and 19 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "63",
      "77",
      "57",
      "58"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 82 − 5 − 19 = 58.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-918",
    "topic": "services",
    "question": "Device R10 is configured to send syslog messages at severity 2 (critical) and more severe. Which message is included?",
    "options": [
      "4 (warning)",
      "None, syslog thresholds disable logging",
      "1 (alert)",
      "3 (error)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-919",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW10\",\"vlans\":[209,210,211],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "212",
      "210",
      "209",
      "211"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-920",
    "topic": "access",
    "question": "For VLAN 110, SW-A has configured STP priority 16384 and MAC 0000.0000.0001; SW-B has priority 12288 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-921",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 110,111,112. Which IOS command removes only VLAN 111 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 111",
      "switchport access vlan 111",
      "no vlan 111",
      "switchport trunk allowed vlan remove 111"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-922",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.72.0.32/28?",
    "options": [
      "permit host 10.72.0.32",
      "permit 10.72.0.32 0.0.0.255",
      "permit 10.72.0.32 0.0.0.15",
      "permit 10.72.0.32 255.255.255.240"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-923",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.72.0.0/24 to host 192.0.2.20 on destination port 80?",
    "options": [
      "permit tcp 10.72.0.0 0.0.0.255 eq 80 host 192.0.2.20",
      "permit tcp 10.72.0.0 0.0.0.255 host 192.0.2.20 eq 80",
      "permit udp 10.72.0.0 0.0.0.255 host 192.0.2.20 eq 80",
      "permit tcp host 192.0.2.20 10.72.0.0 0.0.0.255 eq 80"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-924",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.26.0.0/16 via next hop A (AD 40) and B (AD 45). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-925",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/10 has configured bandwidth 40 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "26",
      "50",
      "1",
      "25"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-926",
    "topic": "connectivity",
    "question": "R1 has 10.72.0.0/16 via A, 10.72.64.0/18 via B, 10.72.80.0/20 via C and a default via D. Where will destination 10.72.90.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-927",
    "topic": "services",
    "question": "A DHCP pool has 84 eligible host addresses before exclusions. 6 are excluded, and 20 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "57",
      "58",
      "64",
      "78"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 84 − 6 − 20 = 58.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-928",
    "topic": "services",
    "question": "Device R11 is configured to send syslog messages at severity 3 (error) and more severe. Which message is included?",
    "options": [
      "2 (critical)",
      "4 (warning)",
      "5 (notification)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-929",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW11\",\"vlans\":[210,211,212],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "210",
      "212",
      "213",
      "211"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-930",
    "topic": "access",
    "question": "For VLAN 111, SW-A has configured STP priority 20480 and MAC 0000.0000.0001; SW-B has priority 16384 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-931",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 111,112,113. Which IOS command removes only VLAN 112 without replacing the entire list?",
    "options": [
      "no vlan 112",
      "switchport trunk allowed vlan remove 112",
      "switchport trunk allowed vlan 112",
      "switchport access vlan 112"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-932",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.76.0.24/29?",
    "options": [
      "permit 10.76.0.24 0.0.0.7",
      "permit 10.76.0.24 255.255.255.248",
      "permit host 10.76.0.24",
      "permit 10.76.0.24 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-933",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.76.0.0/24 to host 192.0.2.21 on destination port 25?",
    "options": [
      "permit udp 10.76.0.0 0.0.0.255 host 192.0.2.21 eq 25",
      "permit tcp host 192.0.2.21 10.76.0.0 0.0.0.255 eq 25",
      "permit tcp 10.76.0.0 0.0.0.255 eq 25 host 192.0.2.21",
      "permit tcp 10.76.0.0 0.0.0.255 host 192.0.2.21 eq 25"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-934",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.27.0.0/16 via next hop A (AD 43) and B (AD 48). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-935",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/11 has configured bandwidth 100 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "10",
      "11",
      "20"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-936",
    "topic": "connectivity",
    "question": "R1 has 10.76.0.0/16 via A, 10.76.64.0/18 via B, 10.76.80.0/20 via C and a default via D. Where will destination 10.76.91.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-937",
    "topic": "services",
    "question": "A DHCP pool has 86 eligible host addresses before exclusions. 7 are excluded, and 21 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "65",
      "79",
      "57",
      "58"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 86 − 7 − 21 = 58.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-938",
    "topic": "services",
    "question": "Device R12 is configured to send syslog messages at severity 4 (warning) and more severe. Which message is included?",
    "options": [
      "6 (informational)",
      "None, syslog thresholds disable logging",
      "3 (error)",
      "5 (notification)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-939",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW12\",\"vlans\":[211,212,213],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "214",
      "212",
      "211",
      "213"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-940",
    "topic": "access",
    "question": "For VLAN 112, SW-A has configured STP priority 8192 and MAC 0000.0000.0001; SW-B has priority 4096 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-941",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 112,113,114. Which IOS command removes only VLAN 113 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 113",
      "switchport access vlan 113",
      "no vlan 113",
      "switchport trunk allowed vlan remove 113"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-942",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.80.0.0/26?",
    "options": [
      "permit host 10.80.0.0",
      "permit 10.80.0.0 0.0.0.255",
      "permit 10.80.0.0 0.0.0.63",
      "permit 10.80.0.0 255.255.255.192"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-943",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.80.0.0/24 to host 192.0.2.22 on destination port 22?",
    "options": [
      "permit tcp 10.80.0.0 0.0.0.255 eq 22 host 192.0.2.22",
      "permit tcp 10.80.0.0 0.0.0.255 host 192.0.2.22 eq 22",
      "permit udp 10.80.0.0 0.0.0.255 host 192.0.2.22 eq 22",
      "permit tcp host 192.0.2.22 10.80.0.0 0.0.0.255 eq 22"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-944",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.28.0.0/16 via next hop A (AD 46) and B (AD 51). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-945",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/12 has configured bandwidth 10 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "101",
      "200",
      "1",
      "100"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-946",
    "topic": "connectivity",
    "question": "R1 has 10.80.0.0/16 via A, 10.80.64.0/18 via B, 10.80.80.0/20 via C and a default via D. Where will destination 10.80.92.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-947",
    "topic": "services",
    "question": "A DHCP pool has 88 eligible host addresses before exclusions. 4 are excluded, and 22 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "61",
      "62",
      "66",
      "84"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 88 − 4 − 22 = 62.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-948",
    "topic": "services",
    "question": "Device R13 is configured to send syslog messages at severity 5 (notification) and more severe. Which message is included?",
    "options": [
      "4 (warning)",
      "6 (informational)",
      "7 (debugging)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-949",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW13\",\"vlans\":[212,213,214],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "212",
      "214",
      "215",
      "213"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-950",
    "topic": "access",
    "question": "For VLAN 113, SW-A has configured STP priority 12288 and MAC 0000.0000.0001; SW-B has priority 8192 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-951",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 113,114,115. Which IOS command removes only VLAN 114 without replacing the entire list?",
    "options": [
      "no vlan 114",
      "switchport trunk allowed vlan remove 114",
      "switchport trunk allowed vlan 114",
      "switchport access vlan 114"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-952",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.84.0.32/27?",
    "options": [
      "permit 10.84.0.32 0.0.0.31",
      "permit 10.84.0.32 255.255.255.224",
      "permit host 10.84.0.32",
      "permit 10.84.0.32 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-953",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.84.0.0/24 to host 192.0.2.23 on destination port 443?",
    "options": [
      "permit udp 10.84.0.0 0.0.0.255 host 192.0.2.23 eq 443",
      "permit tcp host 192.0.2.23 10.84.0.0 0.0.0.255 eq 443",
      "permit tcp 10.84.0.0 0.0.0.255 eq 443 host 192.0.2.23",
      "permit tcp 10.84.0.0 0.0.0.255 host 192.0.2.23 eq 443"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-954",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.29.0.0/16 via next hop A (AD 49) and B (AD 54). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-955",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/13 has configured bandwidth 20 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "50",
      "51",
      "100"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-956",
    "topic": "connectivity",
    "question": "R1 has 10.84.0.0/16 via A, 10.84.64.0/18 via B, 10.84.80.0/20 via C and a default via D. Where will destination 10.84.93.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-957",
    "topic": "services",
    "question": "A DHCP pool has 90 eligible host addresses before exclusions. 5 are excluded, and 23 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "67",
      "85",
      "61",
      "62"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 90 − 5 − 23 = 62.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-958",
    "topic": "services",
    "question": "Device R14 is configured to send syslog messages at severity 6 (informational) and more severe. Which message is included?",
    "options": [
      "7 (debugging)",
      "None, syslog thresholds disable logging",
      "5 (notification)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-959",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW14\",\"vlans\":[213,214,215],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "216",
      "214",
      "213",
      "215"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-960",
    "topic": "access",
    "question": "For VLAN 114, SW-A has configured STP priority 16384 and MAC 0000.0000.0001; SW-B has priority 12288 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "SW-B",
      "SW-A",
      "Both",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-961",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 114,115,116. Which IOS command removes only VLAN 115 without replacing the entire list?",
    "options": [
      "switchport trunk allowed vlan 115",
      "switchport access vlan 115",
      "no vlan 115",
      "switchport trunk allowed vlan remove 115"
    ],
    "correct": [
      3
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-962",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.88.0.32/28?",
    "options": [
      "permit host 10.88.0.32",
      "permit 10.88.0.32 0.0.0.255",
      "permit 10.88.0.32 0.0.0.15",
      "permit 10.88.0.32 255.255.255.240"
    ],
    "correct": [
      2
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-963",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.88.0.0/24 to host 192.0.2.24 on destination port 80?",
    "options": [
      "permit tcp 10.88.0.0 0.0.0.255 eq 80 host 192.0.2.24",
      "permit tcp 10.88.0.0 0.0.0.255 host 192.0.2.24 eq 80",
      "permit udp 10.88.0.0 0.0.0.255 host 192.0.2.24 eq 80",
      "permit tcp host 192.0.2.24 10.88.0.0 0.0.0.255 eq 80"
    ],
    "correct": [
      1
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-964",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.30.0.0/16 via next hop A (AD 52) and B (AD 57). Which route is preferred?",
    "options": [
      "A",
      "B",
      "Both equally",
      "Neither"
    ],
    "correct": [
      0
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-965",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/14 has configured bandwidth 40 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "26",
      "50",
      "1",
      "25"
    ],
    "correct": [
      3
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-966",
    "topic": "connectivity",
    "question": "R1 has 10.88.0.0/16 via A, 10.88.64.0/18 via B, 10.88.80.0/20 via C and a default via D. Where will destination 10.88.94.15 be sent?",
    "options": [
      "A",
      "D",
      "C",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-967",
    "topic": "services",
    "question": "A DHCP pool has 92 eligible host addresses before exclusions. 6 are excluded, and 24 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "61",
      "62",
      "68",
      "86"
    ],
    "correct": [
      1
    ],
    "explanation": "Available = 92 − 6 − 24 = 62.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-968",
    "topic": "services",
    "question": "Device R15 is configured to send syslog messages at severity 0 (emergency) and more severe. Which message is included?",
    "options": [
      "0 (emergency)",
      "1 (alert)",
      "2 (critical)",
      "None, syslog thresholds disable logging"
    ],
    "correct": [
      0
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-969",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW15\",\"vlans\":[214,215,216],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "214",
      "216",
      "217",
      "215"
    ],
    "correct": [
      3
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-970",
    "topic": "access",
    "question": "For VLAN 115, SW-A has configured STP priority 20480 and MAC 0000.0000.0001; SW-B has priority 16384 and MAC 0000.0000.0002. Which wins root election if these are the only switches?",
    "options": [
      "Both",
      "Neither",
      "SW-B",
      "SW-A"
    ],
    "correct": [
      2
    ],
    "explanation": "Bridge priority is compared before MAC address; the VLAN system ID is identical.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-971",
    "topic": "access",
    "question": "A trunk's allowed VLAN list is 115,116,117. Which IOS command removes only VLAN 116 without replacing the entire list?",
    "options": [
      "no vlan 116",
      "switchport trunk allowed vlan remove 116",
      "switchport trunk allowed vlan 116",
      "switchport access vlan 116"
    ],
    "correct": [
      1
    ],
    "explanation": "The remove keyword updates the existing trunk allowed VLAN list.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-972",
    "topic": "security",
    "question": "Which standard IPv4 ACL entry permits exactly the source subnet 10.92.0.24/29?",
    "options": [
      "permit 10.92.0.24 0.0.0.7",
      "permit 10.92.0.24 255.255.255.248",
      "permit host 10.92.0.24",
      "permit 10.92.0.24 0.0.0.255"
    ],
    "correct": [
      0
    ],
    "explanation": "The wildcard is the inverse of the subnet mask, and the base address is aligned.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-973",
    "topic": "security",
    "question": "Which extended ACL entry permits TCP from 10.92.0.0/24 to host 192.0.2.25 on destination port 25?",
    "options": [
      "permit udp 10.92.0.0 0.0.0.255 host 192.0.2.25 eq 25",
      "permit tcp host 192.0.2.25 10.92.0.0 0.0.0.255 eq 25",
      "permit tcp 10.92.0.0 0.0.0.255 eq 25 host 192.0.2.25",
      "permit tcp 10.92.0.0 0.0.0.255 host 192.0.2.25 eq 25"
    ],
    "correct": [
      3
    ],
    "explanation": "Match protocol, source subnet, destination host and destination port in that order.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-974",
    "topic": "connectivity",
    "question": "R1 has two eligible static routes for 172.31.0.0/16 via next hop A (AD 55) and B (AD 60). Which route is preferred?",
    "options": [
      "Both equally",
      "Neither",
      "A",
      "B"
    ],
    "correct": [
      2
    ],
    "explanation": "For the same prefix, lower administrative distance is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-975",
    "topic": "connectivity",
    "question": "An OSPF router uses a reference bandwidth of 1000 Mbps. Interface Gi0/15 has configured bandwidth 100 Mbps and no explicit cost. What is its OSPF cost?",
    "options": [
      "1",
      "10",
      "11",
      "20"
    ],
    "correct": [
      1
    ],
    "explanation": "Cost is reference bandwidth divided by interface bandwidth.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-976",
    "topic": "connectivity",
    "question": "R1 has 10.92.0.0/16 via A, 10.92.64.0/18 via B, 10.92.80.0/20 via C and a default via D. Where will destination 10.92.95.15 be sent?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correct": [
      0
    ],
    "explanation": "The destination matches the /20, which is more specific than /18, /16 and /0.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-977",
    "topic": "services",
    "question": "A DHCP pool has 94 eligible host addresses before exclusions. 7 are excluded, and 25 other addresses are actively leased. Assuming no conflicts or reservations, how many remain available?",
    "options": [
      "69",
      "87",
      "61",
      "62"
    ],
    "correct": [
      3
    ],
    "explanation": "Available = 94 − 7 − 25 = 62.",
    "difficulty": "hard",
    "type": "single"
  },
  {
    "id": "ccna-978",
    "topic": "services",
    "question": "Device R16 is configured to send syslog messages at severity 1 (alert) and more severe. Which message is included?",
    "options": [
      "3 (error)",
      "None, syslog thresholds disable logging",
      "0 (emergency)",
      "2 (critical)"
    ],
    "correct": [
      2
    ],
    "explanation": "Numerically lower severity levels are more severe and are included by the threshold.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-979",
    "topic": "automation",
    "question": "A controller returns {\"device\":\"SW16\",\"vlans\":[215,216,217],\"enabled\":true}. What is the second element of the vlans array?",
    "options": [
      "218",
      "216",
      "215",
      "217"
    ],
    "correct": [
      1
    ],
    "explanation": "JSON arrays are ordered; the second entry is at zero-based index 1.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-980",
    "topic": "access",
    "question": "Which TWO are common causes of an access port showing no physical link?",
    "options": [
      "Disconnected cable",
      "Remote NIC powered off",
      "Incorrect DNS suffix alone",
      "Incorrect DHCP lease duration alone"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Physical link depends on cabling and an operational link partner.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-981",
    "topic": "access",
    "question": "What does an STP port cost represent?",
    "options": [
      "Number of VLANs allowed",
      "Administrative distance",
      "TCP window size",
      "Relative cost of traversing a link toward the root"
    ],
    "correct": [
      3
    ],
    "explanation": "STP uses accumulated path cost when selecting the best root path.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-982",
    "topic": "access",
    "question": "In a simple STP topology, a switch has two root paths with costs 19 and 38. Which path is preferred when other conditions are normal?",
    "options": [
      "Both as root ports",
      "The path with highest IP address",
      "Cost 19",
      "Cost 38"
    ],
    "correct": [
      2
    ],
    "explanation": "The lower accumulated root path cost is preferred.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-983",
    "topic": "access",
    "question": "Which TWO are useful checks when a tagged WLAN's clients cannot reach their gateway but association succeeds?",
    "options": [
      "NTP stratum of an unrelated router",
      "WLAN-to-VLAN mapping",
      "VLAN availability along the wired forwarding path",
      "Client screen brightness"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Wireless association alone does not prove wired VLAN connectivity.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-984",
    "topic": "access",
    "question": "Which Cisco IOS command shows the configured native VLAN on an operational trunk?",
    "options": [
      "show interfaces trunk",
      "show ip ospf database",
      "show access-lists",
      "show ip dhcp pool"
    ],
    "correct": [
      0
    ],
    "explanation": "Trunk output includes the native VLAN.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-985",
    "topic": "connectivity",
    "question": "An IPv4 static route specifies a next-hop address that cannot be resolved through any usable route. Is the static route normally installed?",
    "options": [
      "No",
      "Yes"
    ],
    "correct": [
      0
    ],
    "explanation": "A recursive next hop must be reachable for the ordinary static route to be installed.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-986",
    "topic": "connectivity",
    "question": "Which TWO conditions are required for normal inter-subnet communication between two end hosts?",
    "options": [
      "Identical IPv4 addresses on both hosts",
      "Identical switch interface names",
      "Usable forwarding paths for both directions",
      "Correct local gateway selection when needed"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "Bidirectional communication requires usable paths and correct host forwarding decisions.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-987",
    "topic": "connectivity",
    "question": "A router uses a 100 Mbps OSPF reference bandwidth. Why can both 1 Gbps and 10 Gbps interfaces have cost 1 by default?",
    "options": [
      "The router uses hop count only",
      "The computed cost has a minimum of 1",
      "OSPF ignores bandwidth in every case",
      "Both interfaces operate at 100 Mbps"
    ],
    "correct": [
      1
    ],
    "explanation": "A higher reference bandwidth can differentiate modern high-speed links.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-988",
    "topic": "connectivity",
    "question": "Which TWO configuration values can influence HSRP active-router selection?",
    "options": [
      "HSRP priority",
      "Interface tracking that reduces effective priority",
      "DNS TTL",
      "STP port cost directly"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Configured priority and tracking can influence the active role, subject to election and preemption behavior.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-989",
    "topic": "services",
    "question": "Which DHCPv4 option supplies the default router addresses?",
    "options": [
      "Option 6",
      "Option 51",
      "Option 53",
      "Option 3"
    ],
    "correct": [
      3
    ],
    "explanation": "Option 3 specifies routers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-990",
    "topic": "services",
    "question": "Which DHCPv4 option supplies DNS server addresses?",
    "options": [
      "Option 51",
      "Option 53",
      "Option 6",
      "Option 3"
    ],
    "correct": [
      2
    ],
    "explanation": "Option 6 supplies DNS servers.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-991",
    "topic": "services",
    "question": "Which DHCPv4 option identifies message type such as Discover or Offer?",
    "options": [
      "Option 51",
      "Option 53",
      "Option 3",
      "Option 6"
    ],
    "correct": [
      1
    ],
    "explanation": "Option 53 identifies the DHCP message type.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-992",
    "topic": "services",
    "question": "Which TWO can help diagnose a client receiving the wrong DHCP options?",
    "options": [
      "Inspect the selected DHCP server's scope configuration",
      "Capture or inspect the DHCP Offer and ACK",
      "Change all switch MAC addresses",
      "Disable routing throughout the campus"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Scope configuration and actual messages show which options the client receives.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-993",
    "topic": "security",
    "question": "A network device's administrative account is compromised. Which TWO immediate containment measures are appropriate?",
    "options": [
      "Review and restrict active administrative access",
      "Disable all audit logging",
      "Publish the compromised password",
      "Revoke or rotate the affected credentials"
    ],
    "correct": [
      0,
      3
    ],
    "explanation": "Credential revocation and access containment limit further misuse.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-994",
    "topic": "security",
    "question": "Which security property is most directly supported by checking a downloaded configuration file against a trusted cryptographic hash?",
    "options": [
      "Network routing",
      "VLAN isolation",
      "Integrity",
      "Availability"
    ],
    "correct": [
      2
    ],
    "explanation": "A trusted hash can detect unauthorized or accidental file changes.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-995",
    "topic": "security",
    "question": "Which TWO protections can reduce the risk of a rogue access-layer device?",
    "options": [
      "Increasing OSPF reference bandwidth",
      "802.1X access control",
      "Disabling unused switch ports",
      "Increasing DNS TTL"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "Both controls restrict unauthorized attachment.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-996",
    "topic": "automation",
    "question": "Which TWO items are useful when documenting an API request that failed?",
    "options": [
      "HTTP response status",
      "Relevant sanitized response body",
      "Plaintext access token in a public log",
      "An unrelated switch MAC address"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Status and sanitized response details help isolate failures without exposing credentials.",
    "difficulty": "medium",
    "type": "multi"
  },
  {
    "id": "ccna-997",
    "topic": "automation",
    "question": "What is the advantage of using an API schema when constructing automation?",
    "options": [
      "Guarantees zero packet loss",
      "Replaces authorization",
      "Automatically supplies credentials",
      "Defines expected fields and data types"
    ],
    "correct": [
      3
    ],
    "explanation": "A schema describes valid data structures and helps validation.",
    "difficulty": "medium",
    "type": "single"
  },
  {
    "id": "ccna-998",
    "topic": "automation",
    "question": "A REST API returns {\"enabled\": \"false\"}. Is enabled a JSON boolean?",
    "options": [
      "No",
      "Yes"
    ],
    "correct": [
      0
    ],
    "explanation": "The quoted value is a string, not the boolean false.",
    "difficulty": "medium",
    "type": "tf"
  },
  {
    "id": "ccna-999",
    "topic": "automation",
    "question": "A controller's API accepts a request and returns HTTP 202. Does that status alone prove the configuration change has finished?",
    "options": [
      "No",
      "Yes"
    ],
    "correct": [
      0
    ],
    "explanation": "202 Accepted means processing has been accepted but may not be complete.",
    "difficulty": "medium",
    "type": "tf"
  }
];
