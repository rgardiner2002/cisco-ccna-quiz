const baseQuestions = [
  {
    "topic": "Network Fundamentals",
    "q": "Which device forwards packets between IP networks?",
    "options": [
      "Router",
      "Hub",
      "Repeater",
      "Layer 2 bridge"
    ],
    "answer": "Router",
    "e": "Routers use IP routing tables."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which field does a switch learn from incoming Ethernet frames?",
    "options": [
      "Source MAC",
      "Destination MAC",
      "Source IP",
      "Destination IP"
    ],
    "answer": "Source MAC",
    "e": "The source MAC is associated with the ingress port."
  },
  {
    "topic": "Network Fundamentals",
    "q": "How is unknown unicast handled by a normal switch?",
    "options": [
      "Flood within VLAN except ingress",
      "Drop always",
      "Flood every VLAN",
      "Send to gateway only"
    ],
    "answer": "Flood within VLAN except ingress",
    "e": "Unknown unicast flooding is confined to its VLAN."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which transport protocol offers reliable ordered delivery?",
    "options": [
      "TCP",
      "UDP",
      "ICMP",
      "ARP"
    ],
    "answer": "TCP",
    "e": "TCP uses sequence numbers and acknowledgements."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which protocol resolves a local IPv4 address to a MAC?",
    "options": [
      "ARP",
      "DNS",
      "NTP",
      "DHCP"
    ],
    "answer": "ARP",
    "e": "ARP discovers local link-layer addresses."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which IPv6 prefix identifies link-local unicast?",
    "options": [
      "FE80::/10",
      "FC00::/7",
      "FF00::/8",
      "2000::/3"
    ],
    "answer": "FE80::/10",
    "e": "Link-local addresses use FE80::/10."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which IPv6 address is loopback?",
    "options": [
      "::1",
      "::",
      "FF02::1",
      "FE80::1"
    ],
    "answer": "::1",
    "e": "IPv6 loopback is ::1."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which IPv6 prefix identifies multicast?",
    "options": [
      "FF00::/8",
      "FE80::/10",
      "FC00::/7",
      "2000::/3"
    ],
    "answer": "FF00::/8",
    "e": "Multicast begins with FF."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which IPv4 block is private?",
    "options": [
      "172.16.0.0/12",
      "172.32.0.0/12",
      "11.0.0.0/8",
      "192.0.2.0/24"
    ],
    "answer": "172.16.0.0/12",
    "e": "RFC 1918 includes 172.16 through 172.31."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is a principal benefit of single-mode fibre?",
    "options": [
      "Long optical reach",
      "Native PoE",
      "Lower IP overhead",
      "Collision detection"
    ],
    "answer": "Long optical reach",
    "e": "Single-mode fibre limits modal dispersion."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What does a rising CRC error counter indicate?",
    "options": [
      "Frame corruption",
      "DNS timeout",
      "OSPF area mismatch",
      "Expired DHCP lease"
    ],
    "answer": "Frame corruption",
    "e": "CRC errors indicate damaged frames."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which Ethernet mode avoids collisions on point-to-point links?",
    "options": [
      "Full duplex",
      "Half duplex",
      "Shared hub",
      "CSMA/CD half duplex"
    ],
    "answer": "Full duplex",
    "e": "Full duplex supports simultaneous transmission and reception."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is a VRF used for?",
    "options": [
      "Separate routing tables",
      "Encrypt frames",
      "Combine ports",
      "Assign DNS names"
    ],
    "answer": "Separate routing tables",
    "e": "VRFs isolate routing instances."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What distinguishes typical containers from VMs?",
    "options": [
      "Share host kernel",
      "Require separate physical NICs",
      "Always run bare metal",
      "Cannot use virtual networks"
    ],
    "answer": "Share host kernel",
    "e": "Containers generally share an OS kernel."
  },
  {
    "topic": "Network Fundamentals",
    "q": "How are leaves connected in a conventional spine-leaf fabric?",
    "options": [
      "Each leaf to every spine",
      "Only to adjacent leaves",
      "To one spine only",
      "In a ring"
    ],
    "answer": "Each leaf to every spine",
    "e": "Each leaf connects to each spine."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which device centrally manages lightweight APs?",
    "options": [
      "WLC",
      "DHCP relay",
      "Hub",
      "DNS resolver"
    ],
    "answer": "WLC",
    "e": "Wireless LAN controllers coordinate APs."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What does PoE provide?",
    "options": [
      "Power and data",
      "Optical signals",
      "Only power",
      "Only management frames"
    ],
    "answer": "Power and data",
    "e": "PoE powers endpoints over Ethernet."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is an SSID?",
    "options": [
      "Wireless network name",
      "AP MAC address",
      "Encryption key",
      "Channel width"
    ],
    "answer": "Wireless network name",
    "e": "SSID identifies a wireless network."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which 2.4 GHz channels are conventionally non-overlapping at 20 MHz?",
    "options": [
      "1, 6, 11",
      "1, 2, 3",
      "3, 6, 9",
      "5, 6, 7"
    ],
    "answer": "1, 6, 11",
    "e": "These channels are spaced apart."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is a default gateway used for?",
    "options": [
      "Reach remote IP networks",
      "Resolve domain names",
      "Assign MAC addresses",
      "Synchronise clocks"
    ],
    "answer": "Reach remote IP networks",
    "e": "Hosts send off-subnet traffic to their gateway."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which Linux command displays interface IP addresses?",
    "options": [
      "ip addr",
      "dig",
      "traceroute",
      "ip route flush"
    ],
    "answer": "ip addr",
    "e": "ip addr lists interface addresses."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which Windows command shows DHCP and IP configuration?",
    "options": [
      "ipconfig /all",
      "nslookup",
      "arp -d",
      "netstat -r"
    ],
    "answer": "ipconfig /all",
    "e": "ipconfig /all displays adapter configuration."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is IPv6 anycast used for?",
    "options": [
      "Reach one of several interfaces sharing an address",
      "Broadcast to all hosts",
      "Identify loopback only",
      "Identify every multicast group"
    ],
    "answer": "Reach one of several interfaces sharing an address",
    "e": "Routing selects one instance."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is the Ethernet MAC address length?",
    "options": [
      "48 bits",
      "32 bits",
      "64 bits",
      "128 bits"
    ],
    "answer": "48 bits",
    "e": "Ethernet MAC addresses are 48 bits."
  },
  {
    "topic": "Network Fundamentals",
    "q": "Which OSI layer handles IP routing?",
    "options": [
      "Network",
      "Physical",
      "Session",
      "Presentation"
    ],
    "answer": "Network",
    "e": "Layer 3 handles IP forwarding."
  },
  {
    "topic": "Network Fundamentals",
    "q": "What is the role of an IPS?",
    "options": [
      "Detect and block malicious traffic",
      "Assign VLAN IDs",
      "Resolve MAC addresses",
      "Synchronise NTP"
    ],
    "answer": "Detect and block malicious traffic",
    "e": "An IPS can actively block detected attacks."
  },
  {
    "topic": "Network Access",
    "q": "Which protocol tags VLANs on Ethernet trunks?",
    "options": [
      "802.1Q",
      "802.1X",
      "802.11ac",
      "802.3af"
    ],
    "answer": "802.1Q",
    "e": "802.1Q adds VLAN identification."
  },
  {
    "topic": "Network Access",
    "q": "On a default Cisco 802.1Q trunk which VLAN is normally untagged?",
    "options": [
      "Native VLAN",
      "Voice VLAN",
      "All VLANs",
      "Management VLAN always"
    ],
    "answer": "Native VLAN",
    "e": "Native VLAN traffic is normally untagged."
  },
  {
    "topic": "Network Access",
    "q": "Which command sets a Cisco switchport to access mode?",
    "options": [
      "switchport mode access",
      "switchport trunk native vlan",
      "ip routing",
      "channel-group 1 mode active"
    ],
    "answer": "switchport mode access",
    "e": "Access mode makes the port non-trunking."
  },
  {
    "topic": "Network Access",
    "q": "Which command assigns access VLAN 20?",
    "options": [
      "switchport access vlan 20",
      "vlan 20 access",
      "ip vlan 20",
      "switchport trunk native vlan 20"
    ],
    "answer": "switchport access vlan 20",
    "e": "This interface command sets the access VLAN."
  },
  {
    "topic": "Network Access",
    "q": "Which command displays trunk status and allowed VLANs?",
    "options": [
      "show interfaces trunk",
      "show ip route",
      "show arp",
      "show ip ospf neighbor"
    ],
    "answer": "show interfaces trunk",
    "e": "The trunk display includes VLAN information."
  },
  {
    "topic": "Network Access",
    "q": "Which STP bridge becomes root?",
    "options": [
      "Lowest bridge ID",
      "Highest bridge ID",
      "Highest port number",
      "Lowest IP address"
    ],
    "answer": "Lowest bridge ID",
    "e": "Root election uses bridge ID."
  },
  {
    "topic": "Network Access",
    "q": "What is default STP bridge priority before system ID extension?",
    "options": [
      "32768",
      "4096",
      "65535",
      "0"
    ],
    "answer": "32768",
    "e": "Cisco defaults to priority 32768."
  },
  {
    "topic": "Network Access",
    "q": "Which RSTP state permits learning and forwarding?",
    "options": [
      "Forwarding",
      "Discarding",
      "Learning",
      "Blocking"
    ],
    "answer": "Forwarding",
    "e": "Forwarding handles user frames and learns MACs."
  },
  {
    "topic": "Network Access",
    "q": "What is an alternate RSTP port?",
    "options": [
      "Backup path toward root",
      "Always a root bridge port",
      "Routed uplink",
      "Management interface"
    ],
    "answer": "Backup path toward root",
    "e": "Alternate ports offer another root path."
  },
  {
    "topic": "Network Access",
    "q": "What does PortFast do?",
    "options": [
      "Rapidly transitions an edge port to forwarding",
      "Disables STP globally",
      "Forces root election",
      "Enables LACP"
    ],
    "answer": "Rapidly transitions an edge port to forwarding",
    "e": "PortFast avoids normal startup delay on edge ports."
  },
  {
    "topic": "Network Access",
    "q": "What does BPDU Guard normally do on receiving a BPDU?",
    "options": [
      "Err-disables protected port",
      "Changes VLAN",
      "Enables routing",
      "Raises speed"
    ],
    "answer": "Err-disables protected port",
    "e": "BPDU Guard protects edge ports."
  },
  {
    "topic": "Network Access",
    "q": "Which protocol negotiates standards-based EtherChannel?",
    "options": [
      "LACP",
      "PAgP",
      "DTP",
      "VTP"
    ],
    "answer": "LACP",
    "e": "LACP is standards-based."
  },
  {
    "topic": "Network Access",
    "q": "Which LACP pairing forms a channel when settings match?",
    "options": [
      "Active and passive",
      "Passive and passive",
      "Auto and auto",
      "Desirable and passive"
    ],
    "answer": "Active and passive",
    "e": "At least one side initiates LACP."
  },
  {
    "topic": "Network Access",
    "q": "Which command verifies EtherChannel summary?",
    "options": [
      "show etherchannel summary",
      "show spanning-tree root",
      "show ip interface brief",
      "show vlan brief"
    ],
    "answer": "show etherchannel summary",
    "e": "This lists bundles and member states."
  },
  {
    "topic": "Network Access",
    "q": "What must normally match across EtherChannel members?",
    "options": [
      "Speed, duplex and VLAN settings",
      "Interface description",
      "MAC address",
      "Physical port number"
    ],
    "answer": "Speed, duplex and VLAN settings",
    "e": "Links need compatible settings."
  },
  {
    "topic": "Network Access",
    "q": "Which discovery protocol is vendor-neutral?",
    "options": [
      "LLDP",
      "CDP",
      "PAgP",
      "DTP"
    ],
    "answer": "LLDP",
    "e": "LLDP is IEEE 802.1AB."
  },
  {
    "topic": "Network Access",
    "q": "Which command displays directly connected Cisco neighbors using CDP?",
    "options": [
      "show cdp neighbors",
      "show ip route",
      "show mac address-table aging-time",
      "show access-lists"
    ],
    "answer": "show cdp neighbors",
    "e": "CDP advertises neighbor information."
  },
  {
    "topic": "Network Access",
    "q": "What does a voice VLAN allow?",
    "options": [
      "Separate voice traffic from access data",
      "Disable all data",
      "Replace DHCP",
      "Prevent PoE"
    ],
    "answer": "Separate voice traffic from access data",
    "e": "Voice and data can use different VLANs."
  },
  {
    "topic": "Network Access",
    "q": "What is router-on-a-stick?",
    "options": [
      "Routing VLANs via tagged subinterfaces",
      "Layer 2 loop prevention",
      "Wireless roaming",
      "Multiple WAN circuits"
    ],
    "answer": "Routing VLANs via tagged subinterfaces",
    "e": "Subinterfaces terminate VLANs on one trunk."
  },
  {
    "topic": "Network Access",
    "q": "What is an SVI?",
    "options": [
      "Logical Layer 3 interface for a VLAN",
      "Physical fibre connector",
      "LACP member",
      "Wireless antenna"
    ],
    "answer": "Logical Layer 3 interface for a VLAN",
    "e": "An SVI provides IP connectivity to a VLAN."
  },
  {
    "topic": "Network Access",
    "q": "Which protocol carries lightweight AP control traffic to a WLC?",
    "options": [
      "CAPWAP",
      "OSPF",
      "LACP",
      "STP"
    ],
    "answer": "CAPWAP",
    "e": "CAPWAP supports controller-managed APs."
  },
  {
    "topic": "Network Access",
    "q": "What is a wireless BSSID normally associated with?",
    "options": [
      "AP radio virtual interface MAC",
      "Client IP",
      "DHCP scope",
      "SSID password"
    ],
    "answer": "AP radio virtual interface MAC",
    "e": "BSSID identifies a basic service set."
  },
  {
    "topic": "Network Access",
    "q": "What does a centrally switched WLAN typically do with client traffic?",
    "options": [
      "Tunnel to controller",
      "Always bridge locally",
      "Use STP to route",
      "Send directly to internet"
    ],
    "answer": "Tunnel to controller",
    "e": "Central switching forwards through the WLC."
  },
  {
    "topic": "Network Access",
    "q": "Which command lists VLAN membership of access ports?",
    "options": [
      "show vlan brief",
      "show ip protocols",
      "show ntp associations",
      "show logging"
    ],
    "answer": "show vlan brief",
    "e": "It lists VLANs and access port membership."
  },
  {
    "topic": "Network Access",
    "q": "What does Root Guard prevent?",
    "options": [
      "Protected port becoming path to a superior root",
      "All broadcasts",
      "MAC learning",
      "All outgoing BPDUs"
    ],
    "answer": "Protected port becoming path to a superior root",
    "e": "Superior BPDUs trigger root-inconsistent state."
  },
  {
    "topic": "Network Access",
    "q": "Which trunk issue can misclassify untagged traffic?",
    "options": [
      "Native VLAN mismatch",
      "Matching allowed VLANs",
      "Matching speed",
      "Matching duplex"
    ],
    "answer": "Native VLAN mismatch",
    "e": "Both ends should agree on native VLAN."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which route wins when multiple installed prefixes match?",
    "options": [
      "Longest prefix match",
      "Lowest metric regardless of prefix",
      "Lowest next-hop IP",
      "Oldest route"
    ],
    "answer": "Longest prefix match",
    "e": "Most specific matching prefix wins."
  },
  {
    "topic": "IP Connectivity",
    "q": "What is Cisco administrative distance for a connected route?",
    "options": [
      "0",
      "1",
      "90",
      "110"
    ],
    "answer": "0",
    "e": "Connected routes have AD 0."
  },
  {
    "topic": "IP Connectivity",
    "q": "What is default Cisco administrative distance for a static route?",
    "options": [
      "1",
      "0",
      "110",
      "120"
    ],
    "answer": "1",
    "e": "Ordinary static routes default to AD 1."
  },
  {
    "topic": "IP Connectivity",
    "q": "What is default Cisco administrative distance for OSPF?",
    "options": [
      "110",
      "90",
      "120",
      "1"
    ],
    "answer": "110",
    "e": "OSPF routes have AD 110."
  },
  {
    "topic": "IP Connectivity",
    "q": "What does a floating static route use?",
    "options": [
      "Higher AD than preferred route",
      "Lower AD than preferred route",
      "Always longer prefix",
      "No next hop"
    ],
    "answer": "Higher AD than preferred route",
    "e": "Higher AD allows backup use."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which command creates a default static route via 192.0.2.1?",
    "options": [
      "ip route 0.0.0.0 0.0.0.0 192.0.2.1",
      "ip default-gateway 0.0.0.0",
      "ip route 255.255.255.255 0.0.0.0 192.0.2.1",
      "network 0.0.0.0"
    ],
    "answer": "ip route 0.0.0.0 0.0.0.0 192.0.2.1",
    "e": "A zero-length prefix matches any destination."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which IPv6 prefix represents a default route?",
    "options": [
      "::/0",
      "::1/128",
      "FE80::/10",
      "FF00::/8"
    ],
    "answer": "::/0",
    "e": "::/0 matches any IPv6 destination."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which routing protocol uses link-state advertisements?",
    "options": [
      "OSPF",
      "RIP",
      "ARP",
      "DHCP"
    ],
    "answer": "OSPF",
    "e": "OSPF distributes link-state information."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which algorithm computes OSPF shortest paths?",
    "options": [
      "Dijkstra SPF",
      "Bellman-Ford",
      "Round robin",
      "CSMA/CD"
    ],
    "answer": "Dijkstra SPF",
    "e": "OSPF builds a shortest-path tree."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which OSPF area is the backbone?",
    "options": [
      "0",
      "1",
      "100",
      "255"
    ],
    "answer": "0",
    "e": "Area 0 is the backbone."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which IP protocol number identifies OSPF?",
    "options": [
      "89",
      "6",
      "17",
      "47"
    ],
    "answer": "89",
    "e": "OSPF runs directly over IP protocol 89."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which OSPF setting must match for ordinary neighbors on the same link?",
    "options": [
      "Area ID",
      "Router ID",
      "Interface description",
      "Hostname"
    ],
    "answer": "Area ID",
    "e": "Neighbors must share an area and compatible parameters."
  },
  {
    "topic": "IP Connectivity",
    "q": "What should OSPF router IDs be within a routing domain?",
    "options": [
      "Unique",
      "Identical",
      "Equal to area ID",
      "Equal to subnet mask"
    ],
    "answer": "Unique",
    "e": "Router IDs identify routers."
  },
  {
    "topic": "IP Connectivity",
    "q": "What is the first OSPF DR election criterion among eligible routers?",
    "options": [
      "Highest interface priority",
      "Lowest router ID",
      "Lowest cost",
      "Highest interface speed"
    ],
    "answer": "Highest interface priority",
    "e": "Priority is compared before router ID."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which OSPF priority prevents DR and BDR election?",
    "options": [
      "0",
      "1",
      "100",
      "255"
    ],
    "answer": "0",
    "e": "Priority zero makes the router ineligible."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which OSPF network type normally has no DR election?",
    "options": [
      "Point-to-point",
      "Broadcast",
      "NBMA",
      "Ethernet broadcast"
    ],
    "answer": "Point-to-point",
    "e": "Point-to-point links do not require DR/BDR."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which command displays OSPF adjacencies?",
    "options": [
      "show ip ospf neighbor",
      "show ip arp",
      "show vlan brief",
      "show ip nat translations"
    ],
    "answer": "show ip ospf neighbor",
    "e": "It displays neighbors and adjacency state."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which route code represents OSPF in Cisco IOS?",
    "options": [
      "O",
      "S",
      "C",
      "L"
    ],
    "answer": "O",
    "e": "O identifies OSPF routes."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which route code represents a local interface host route?",
    "options": [
      "L",
      "O",
      "S",
      "D"
    ],
    "answer": "L",
    "e": "L identifies the local address route."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which command enables IPv6 packet forwarding on IOS?",
    "options": [
      "ipv6 unicast-routing",
      "ip cef only",
      "ipv6 enable only",
      "ip default-gateway"
    ],
    "answer": "ipv6 unicast-routing",
    "e": "Global IPv6 unicast routing enables forwarding."
  },
  {
    "topic": "IP Connectivity",
    "q": "What does a first-hop redundancy protocol provide?",
    "options": [
      "Resilient default gateway",
      "Dynamic DNS",
      "Switch loop prevention",
      "Link encryption"
    ],
    "answer": "Resilient default gateway",
    "e": "Multiple routers present a virtual gateway."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which FHRP is Cisco-developed?",
    "options": [
      "HSRP",
      "VRRP",
      "LACP",
      "LLDP"
    ],
    "answer": "HSRP",
    "e": "HSRP is Cisco-developed."
  },
  {
    "topic": "IP Connectivity",
    "q": "What does OSPF cost generally depend on by default?",
    "options": [
      "Reference bandwidth divided by interface bandwidth",
      "Hop count alone",
      "MAC address",
      "IP TTL"
    ],
    "answer": "Reference bandwidth divided by interface bandwidth",
    "e": "OSPF uses bandwidth-based cost."
  },
  {
    "topic": "IP Connectivity",
    "q": "What happens when an IPv4 router forwards a packet?",
    "options": [
      "TTL decreases by one",
      "TTL increases",
      "Source IP always changes",
      "Destination IP always changes"
    ],
    "answer": "TTL decreases by one",
    "e": "TTL limits routing loops."
  },
  {
    "topic": "IP Connectivity",
    "q": "What is recursive route lookup?",
    "options": [
      "Resolve next-hop reachability through another route",
      "Repeat DNS requests",
      "Learn MACs from every VLAN",
      "Elect a root bridge"
    ],
    "answer": "Resolve next-hop reachability through another route",
    "e": "A next-hop route can require another lookup."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which route wins for equal prefixes learned from different protocols, all else suitable?",
    "options": [
      "Lower administrative distance",
      "Higher administrative distance",
      "Highest metric",
      "Lowest TTL"
    ],
    "answer": "Lower administrative distance",
    "e": "AD compares source preference."
  },
  {
    "topic": "IP Connectivity",
    "q": "Which route wins within OSPF for same prefix and same route type?",
    "options": [
      "Lower cost",
      "Higher cost",
      "Higher AD",
      "Lower router ID always"
    ],
    "answer": "Lower cost",
    "e": "OSPF prefers lower cost."
  },
  {
    "topic": "IP Services",
    "q": "Which DHCP message starts initial IPv4 lease acquisition?",
    "options": [
      "Discover",
      "Offer",
      "Request",
      "ACK"
    ],
    "answer": "Discover",
    "e": "The client discovers servers first."
  },
  {
    "topic": "IP Services",
    "q": "Which Cisco interface command relays DHCP broadcasts to a remote server?",
    "options": [
      "ip helper-address",
      "ip dhcp excluded-address",
      "ip nat inside",
      "ip domain-name"
    ],
    "answer": "ip helper-address",
    "e": "IP helper forwards DHCP requests."
  },
  {
    "topic": "IP Services",
    "q": "Which protocol resolves hostnames to IP addresses?",
    "options": [
      "DNS",
      "NTP",
      "SNMP",
      "TFTP"
    ],
    "answer": "DNS",
    "e": "DNS maps names to resource records."
  },
  {
    "topic": "IP Services",
    "q": "What is an IPv6 address DNS record type?",
    "options": [
      "AAAA",
      "A",
      "MX",
      "PTR"
    ],
    "answer": "AAAA",
    "e": "AAAA stores IPv6 addresses."
  },
  {
    "topic": "IP Services",
    "q": "Which protocol synchronises device clocks?",
    "options": [
      "NTP",
      "FTP",
      "ARP",
      "LACP"
    ],
    "answer": "NTP",
    "e": "NTP synchronises time."
  },
  {
    "topic": "IP Services",
    "q": "Which NAT technique shares one public IP using transport ports?",
    "options": [
      "PAT",
      "Static one-to-one NAT",
      "Proxy ARP",
      "DHCP relay"
    ],
    "answer": "PAT",
    "e": "PAT differentiates sessions by ports."
  },
  {
    "topic": "IP Services",
    "q": "Which command displays active IOS NAT mappings?",
    "options": [
      "show ip nat translations",
      "show ip ospf database",
      "show vlan brief",
      "show interfaces trunk"
    ],
    "answer": "show ip nat translations",
    "e": "This shows NAT translations."
  },
  {
    "topic": "IP Services",
    "q": "What is the most severe syslog level?",
    "options": [
      "0 Emergency",
      "7 Debug",
      "6 Informational",
      "4 Warning"
    ],
    "answer": "0 Emergency",
    "e": "Lower syslog numbers mean higher severity."
  },
  {
    "topic": "IP Services",
    "q": "Which SNMP version supports authentication and privacy?",
    "options": [
      "SNMPv3",
      "SNMPv1",
      "SNMPv2c",
      "SNMPv2 traps only"
    ],
    "answer": "SNMPv3",
    "e": "SNMPv3 supports authPriv."
  },
  {
    "topic": "IP Services",
    "q": "Which protocol is commonly used for encrypted CLI management?",
    "options": [
      "SSH",
      "Telnet",
      "TFTP",
      "SNMPv1"
    ],
    "answer": "SSH",
    "e": "SSH encrypts sessions."
  },
  {
    "topic": "IP Services",
    "q": "Which transport protocol does TFTP use?",
    "options": [
      "UDP",
      "TCP",
      "SCTP",
      "ICMP"
    ],
    "answer": "UDP",
    "e": "TFTP uses UDP."
  },
  {
    "topic": "IP Services",
    "q": "What is QoS classification?",
    "options": [
      "Identify traffic into classes",
      "Encrypt all frames",
      "Assign IP addresses",
      "Elect root bridge"
    ],
    "answer": "Identify traffic into classes",
    "e": "Classification groups traffic for treatment."
  },
  {
    "topic": "IP Services",
    "q": "What does traffic policing typically do to excess traffic?",
    "options": [
      "Drop or remark it",
      "Always buffer indefinitely",
      "Increase physical speed",
      "Change routing protocol"
    ],
    "answer": "Drop or remark it",
    "e": "Policing enforces rate limits."
  },
  {
    "topic": "IP Services",
    "q": "What does traffic shaping typically do to excess traffic?",
    "options": [
      "Buffer and delay it",
      "Always discard immediately",
      "Change VLAN tags only",
      "Disable TCP"
    ],
    "answer": "Buffer and delay it",
    "e": "Shaping smooths the sending rate."
  },
  {
    "topic": "IP Services",
    "q": "What is the default TCP destination port for SSH?",
    "options": [
      "22",
      "23",
      "53",
      "443"
    ],
    "answer": "22",
    "e": "SSH normally uses TCP 22."
  },
  {
    "topic": "IP Services",
    "q": "What is the purpose of a DHCP exclusion?",
    "options": [
      "Prevent dynamic allocation of specified addresses",
      "Remove DNS records",
      "Disable ARP",
      "Enable NAT"
    ],
    "answer": "Prevent dynamic allocation of specified addresses",
    "e": "Excluded addresses are reserved from dynamic allocation."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which ACL type matches primarily source IPv4 address?",
    "options": [
      "Standard IPv4 ACL",
      "Extended IPv4 ACL only",
      "MAC ACL",
      "IPv6 ACL"
    ],
    "answer": "Standard IPv4 ACL",
    "e": "Standard IPv4 ACLs match source addresses."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which ACL type can match TCP destination ports?",
    "options": [
      "Extended IPv4 ACL",
      "Standard IPv4 ACL",
      "VLAN database",
      "MAC table"
    ],
    "answer": "Extended IPv4 ACL",
    "e": "Extended ACLs match protocol and Layer 4 fields."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What is the implicit final action of a normal IPv4 ACL?",
    "options": [
      "Deny",
      "Permit",
      "Log and permit",
      "Redirect"
    ],
    "answer": "Deny",
    "e": "Unmatched packets are denied."
  },
  {
    "topic": "Security Fundamentals",
    "q": "How are ordinary IOS ACL entries evaluated?",
    "options": [
      "Top down, first match",
      "Bottom up",
      "Most specific first",
      "Random"
    ],
    "answer": "Top down, first match",
    "e": "The first matching ACE determines action."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which wildcard mask matches exactly one IPv4 address?",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "0.0.0.255",
      "255.255.255.0"
    ],
    "answer": "0.0.0.0",
    "e": "Zero bits must match."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What does DHCP snooping protect against?",
    "options": [
      "Rogue DHCP servers",
      "OSPF route loops",
      "DNS caching",
      "STP election only"
    ],
    "answer": "Rogue DHCP servers",
    "e": "Untrusted ports cannot send server replies."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What does Dynamic ARP Inspection validate against by default on DHCP networks?",
    "options": [
      "DHCP snooping bindings",
      "OSPF LSDB",
      "DNS cache",
      "NAT table"
    ],
    "answer": "DHCP snooping bindings",
    "e": "DAI verifies IP-to-MAC mappings."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What does switch port security restrict?",
    "options": [
      "Allowed source MAC addresses",
      "DNS query types",
      "OSPF areas",
      "NTP peers"
    ],
    "answer": "Allowed source MAC addresses",
    "e": "Port security limits or specifies MAC addresses."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which port-security violation mode normally err-disables the port?",
    "options": [
      "Shutdown",
      "Restrict",
      "Protect",
      "Monitor"
    ],
    "answer": "Shutdown",
    "e": "Shutdown is the default violation mode."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What does AAA stand for?",
    "options": [
      "Authentication, Authorization, Accounting",
      "Address, Access, Audit",
      "Authentication, ARP, Accounting",
      "Access, Authentication, Availability"
    ],
    "answer": "Authentication, Authorization, Accounting",
    "e": "AAA separates identity, permissions and auditing."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which protocol provides port-based network access control?",
    "options": [
      "802.1X",
      "802.1Q",
      "802.3ad",
      "802.11a"
    ],
    "answer": "802.1X",
    "e": "802.1X authenticates access to a port."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which WLAN security mechanism uses SAE for personal authentication?",
    "options": [
      "WPA3-Personal",
      "WEP",
      "WPA2-Enterprise",
      "Open authentication"
    ],
    "answer": "WPA3-Personal",
    "e": "SAE replaces traditional PSK exchange in WPA3-Personal."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What is a site-to-site VPN used for?",
    "options": [
      "Secure connectivity between networks",
      "Assign client DNS names",
      "Prevent all broadcast frames",
      "Replace switch VLANs"
    ],
    "answer": "Secure connectivity between networks",
    "e": "Site-to-site VPNs protect inter-network traffic."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What is phishing?",
    "options": [
      "Deceptive attempt to obtain sensitive information",
      "Physical cable failure",
      "Routing loop",
      "Normal DNS lookup"
    ],
    "answer": "Deceptive attempt to obtain sensitive information",
    "e": "Phishing uses deception to obtain access or data."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which IOS command restricts VTY inbound access to SSH?",
    "options": [
      "transport input ssh",
      "service password-encryption",
      "ip routing",
      "login banner"
    ],
    "answer": "transport input ssh",
    "e": "The VTY transport command controls allowed protocols."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Why is enable secret preferred over enable password?",
    "options": [
      "Stores a hashed secret",
      "Disables console access",
      "Enables SSH automatically",
      "Uses no authentication"
    ],
    "answer": "Stores a hashed secret",
    "e": "Enable secret uses a one-way hash."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What is least privilege?",
    "options": [
      "Grant only required access",
      "Grant admin to every user",
      "Disable all logging",
      "Share passwords"
    ],
    "answer": "Grant only required access",
    "e": "Least privilege reduces unnecessary permissions."
  },
  {
    "topic": "Security Fundamentals",
    "q": "Which is an example of MFA?",
    "options": [
      "Password plus hardware security key",
      "Two passwords",
      "Username plus password",
      "PIN plus another PIN"
    ],
    "answer": "Password plus hardware security key",
    "e": "A security key and password represent different factors."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What is a vulnerability?",
    "options": [
      "Weakness that may be exploited",
      "Attack actor",
      "Security policy",
      "Backup copy"
    ],
    "answer": "Weakness that may be exploited",
    "e": "A vulnerability is an exploitable weakness."
  },
  {
    "topic": "Security Fundamentals",
    "q": "What is a threat?",
    "options": [
      "Potential cause of harm",
      "Installed patch",
      "Firewall rule",
      "Encrypted backup"
    ],
    "answer": "Potential cause of harm",
    "e": "A threat may exploit a vulnerability."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which HTTP method normally retrieves a REST resource?",
    "options": [
      "GET",
      "POST",
      "DELETE",
      "PATCH"
    ],
    "answer": "GET",
    "e": "GET retrieves a representation."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which HTTP method normally removes a resource?",
    "options": [
      "DELETE",
      "GET",
      "HEAD",
      "OPTIONS"
    ],
    "answer": "DELETE",
    "e": "DELETE requests removal."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which HTTP method commonly applies a partial update?",
    "options": [
      "PATCH",
      "GET",
      "HEAD",
      "OPTIONS"
    ],
    "answer": "PATCH",
    "e": "PATCH applies partial modifications."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which HTTP status indicates successful resource creation?",
    "options": [
      "201",
      "404",
      "401",
      "500"
    ],
    "answer": "201",
    "e": "201 Created indicates creation."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which HTTP status indicates a missing resource?",
    "options": [
      "404",
      "200",
      "201",
      "204"
    ],
    "answer": "404",
    "e": "404 means Not Found."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which format represents objects using key-value pairs and braces?",
    "options": [
      "JSON",
      "Ethernet II",
      "IPv4 header",
      "Syslog severity"
    ],
    "answer": "JSON",
    "e": "JSON objects contain named values."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which JSON value is a boolean?",
    "options": [
      "true",
      "\"true\"",
      "1",
      "\"false\""
    ],
    "answer": "true",
    "e": "Unquoted true is a boolean."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which JSON structure uses square brackets?",
    "options": [
      "Array",
      "Object",
      "String",
      "Number"
    ],
    "answer": "Array",
    "e": "Arrays contain ordered values."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is the main purpose of network automation?",
    "options": [
      "Repeatable consistent operations",
      "Eliminate all routing",
      "Remove need for testing",
      "Replace every switch"
    ],
    "answer": "Repeatable consistent operations",
    "e": "Automation reduces repetitive manual work."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is a northbound API in controller architecture?",
    "options": [
      "Interface toward applications",
      "Physical uplink",
      "Console cable",
      "Interface toward forwarding devices"
    ],
    "answer": "Interface toward applications",
    "e": "Applications interact with controllers through northbound APIs."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is a southbound interface used for?",
    "options": [
      "Controller communication with network devices",
      "User browser bookmarks",
      "DNS zone transfers only",
      "Physical console only"
    ],
    "answer": "Controller communication with network devices",
    "e": "Controllers use southbound interfaces to manage devices."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is the control plane responsible for?",
    "options": [
      "Building forwarding decisions",
      "Transmitting electrical signals only",
      "Storing user files",
      "Rendering dashboards only"
    ],
    "answer": "Building forwarding decisions",
    "e": "The control plane determines paths."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is the data plane responsible for?",
    "options": [
      "Forwarding traffic",
      "Electing administrators",
      "Writing configuration templates",
      "Issuing certificates only"
    ],
    "answer": "Forwarding traffic",
    "e": "The data plane applies forwarding decisions."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is an overlay network?",
    "options": [
      "Logical network over an underlying transport",
      "Physical cabling only",
      "DNS server cluster only",
      "Unconfigured switch"
    ],
    "answer": "Logical network over an underlying transport",
    "e": "Overlays abstract logical connectivity from transport."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is an underlay network?",
    "options": [
      "Transport infrastructure supporting overlays",
      "Application GUI",
      "JSON schema",
      "User authentication token"
    ],
    "answer": "Transport infrastructure supporting overlays",
    "e": "The underlay provides reachability."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which tool commonly uses YAML playbooks?",
    "options": [
      "Ansible",
      "Terraform HCL only",
      "Wireshark",
      "PuTTY"
    ],
    "answer": "Ansible",
    "e": "Ansible playbooks commonly use YAML."
  },
  {
    "topic": "Automation and Programmability",
    "q": "Which tool is commonly used for declarative infrastructure provisioning with HCL?",
    "options": [
      "Terraform",
      "Wireshark",
      "Telnet",
      "Nmap"
    ],
    "answer": "Terraform",
    "e": "Terraform declares desired infrastructure."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is predictive AI typically used for in network operations?",
    "options": [
      "Forecasting likely future conditions",
      "Guaranteeing zero outages",
      "Replacing Ethernet frames",
      "Assigning VLAN tags physically"
    ],
    "answer": "Forecasting likely future conditions",
    "e": "Predictive models estimate future conditions."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is generative AI typically used for?",
    "options": [
      "Producing new content such as configuration drafts",
      "Guaranteeing correct configs",
      "Physically terminating fibre",
      "Replacing IP addressing"
    ],
    "answer": "Producing new content such as configuration drafts",
    "e": "Generative models create content that needs validation."
  },
  {
    "topic": "Automation and Programmability",
    "q": "What is a benefit of controller-based networking?",
    "options": [
      "Centralised policy and management",
      "No need for physical forwarding",
      "No need for authentication",
      "All traffic must use one cable"
    ],
    "answer": "Centralised policy and management",
    "e": "Controllers centralise network management."
  }
];
