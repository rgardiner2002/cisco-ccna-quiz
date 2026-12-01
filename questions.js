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
  }
];
