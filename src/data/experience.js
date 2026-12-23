import { Network, Cloud, Server, Database } from "lucide-react";

const roles = [
  [
    "Sep 2021 – Present",
    "Linkites Infotech",
    "System and Network Engineer",
    "I monitor networks, diagnose hardware and software faults, and support Linux systems, firewalls and remote desktops.",
  ],
  [
    "Mar 2019 – Present",
    "Lemosys Infotech",
    "IT System Administrator",
    "I manage Linux hosting, cloud resources and database access with my team. I configured GitHub Actions pipelines to automate application deployment.",
  ],
  [
    "Mar 2016 – Present",
    "Techinfini Solutions",
    "Linux System Support",
    "I set up web, SQL, Git and cPanel servers and resolve system and network issues remotely and during weekly visits.",
  ],
  [
    "Aug 2013 – Aug 2019",
    "NewTechFusion Cybertech",
    "Linux & IT Support",
    "I supported web hosting, databases and AWS instances, built an inventory website and received the annual award for best inventory maintenance.",
  ],
  [
    "Jan 2009 – Jul 2013",
    "Infocus Computer",
    "Senior Technical Engineer",
    "I maintained CCTV equipment, configured digital and network video recorders and provided remote software support.",
  ],
];
// Keep shared responsibilities consistent across overlapping support engagements.
const systems = [
  [
    "Linux administration",
    "Installed Linux and resolved operating system and web support issues using SSH and Telnet.",
  ],
  [
    "Employee support",
    "Troubleshot and optimized employee computers, including remote desktop sessions over RDP.",
  ],
  [
    "Monitoring and diagnostics",
    "Monitored systems and networks, traced hardware and software faults and restored affected services.",
  ],
];
const setup = [
  "Server setup",
  "Installed and configured software and set up web, SQL, Git and cPanel servers.",
];
const hosting = [
  [
    "Cloud and hosting",
    "Supported AWS EC2 instances and web servers, resolved SSL issues and managed hosting through CWP, Plesk and cPanel.",
  ],
  [
    "Server diagnostics",
    "Used SSH to troubleshoot Apache, Tomcat and MySQL issues remotely. Investigated network and load balancer problems.",
  ],
  [
    "Application support",
    "Helped resolve hosting issues for applications running on Node.js, Magento, Laravel and WordPress.",
  ],
];
const responsibilities = {
  "Linkites Infotech": [
    ...systems,
    [
      "Network and security support",
      "Supported firewalls, web servers and CCTV systems alongside the company’s network.",
    ],
  ],
  "Lemosys Infotech": [
    [
      "Linux and hosting",
      "Installed and maintained Linux on virtual and dedicated servers. Managed hosting with cPanel, WHM, Plesk and CWP and provided remote support over SSH.",
    ],
    [
      "Cloud infrastructure",
      "Provisioned EC2 instances, expanded storage and configured remote access. Administered S3, RDS, Lightsail, Elastic Beanstalk and CodeCommit. Deployed and monitored Linux servers on Google Cloud.",
    ],
    [
      "Application delivery",
      "Configured Node.js servers, managed application processes and tuned server performance. Built GitHub Actions pipelines to automate deployments and server administration.",
    ],
    [
      "Access and security",
      "Managed IAM users, roles, policies, S3 permissions and pipeline authentication. Hardened servers, configured backups and investigated failures.",
    ],
    [
      "Database administration",
      "Installed and maintained MongoDB, PostgreSQL and MySQL, including databases on Amazon RDS. Managed MongoDB Atlas connectivity and access controls. Troubleshot SQL permissions, backups and performance issues.",
    ],
    [
      "Web traffic",
      "Configured DNS records in Route 53, installed SSL certificates and managed virtual hosts. Set up reverse proxies and load balancing for static and dynamic sites.",
    ],
    [
      "Networks and user support",
      "Maintained LAN, WAN, wireless and fiber connectivity. Diagnosed issues with Windows and Linux computers, remote desktops, printers and UPS equipment.",
    ],
    [
      "IT operations",
      "Coordinated equipment repairs with vendors and purchased hardware and software within approved budgets.",
    ],
  ],
  "Techinfini Solutions": [setup, ...systems],
  "NewTechFusion Cybertech": [
    [
      "Inventory and recognition",
      "Built a website to register employee computers and other IT devices. Received the annual award for best inventory maintenance.",
    ],
    [
      "Systems and hardware",
      "Installed and supported Ubuntu, CentOS, Mint, Windows and Windows Server. Set up desktops, laptops and network connections and provided remote support through SSH and RDP.",
    ],
    [
      "Cloud and hosting",
      "Created AWS instances, expanded storage and configured remote access. Managed hosting through CWP, Plesk and cPanel.",
    ],
    [
      "Web and database support",
      "Set up web and SQL servers. Diagnosed Apache, Tomcat, MySQL, MariaDB and load balancer issues and supported Drupal, Magento, PHP and WordPress sites.",
    ],
    [
      "Development tools",
      "Configured Git servers and supported teams using Git and Subversion for version control.",
    ],
  ],
  "Infocus Computer": [
    [
      "CCTV systems",
      "Handled CCTV camera sales and maintenance. Configured digital and network video recorders for online access and provided remote troubleshooting.",
    ],
    [
      "Customer support",
      "Used Remote Desktop Protocol (RDP) to help customers resolve application software issues.",
    ],
  ],
  "Lotzap Solutions": hosting,
  "Canopus Infosystems": hosting,
  "Mactosys Software": hosting,
  "Multistream Technologies": systems,
  "VKAPS IT Solutions": systems,
  "Tekzee Technologies": [setup, ...systems],
};
const past = [
  [
    "Oct 2019 – Apr 2025",
    "Lotzap Solutions",
    "Technical Support",
    "Provided remote client support for AWS EC2, databases, web hosting and application servers.",
  ],
  [
    "Sep 2021 – Apr 2025",
    "Multistream Technologies",
    "System and Network Engineer",
    "Maintained Linux systems and networks and resolved hardware and software issues for employees.",
  ],
  [
    "Sep 2021 – Dec 2024",
    "VKAPS IT Solutions",
    "Linux Support & System Administration",
    "Monitored network performance and supported employees with Linux and remote desktop issues.",
  ],
  [
    "Mar 2021 – Nov 2023",
    "Canopus Infosystems",
    "Technical Support",
    "Troubleshot web servers, SSL certificates, hosting panels and MySQL databases remotely.",
  ],
  [
    "May 2022 – Oct 2023",
    "Tekzee Technologies",
    "Linux Support & System Administration",
    "Provided weekly system support and configured web, SQL, Git and cPanel servers.",
  ],
  [
    "Started Mar 2021",
    "Mactosys Software",
    "Technical Support",
    "Provided remote night-shift support for cloud hosting, application servers and load balancers.",
  ],
];
const timeline = [...roles.slice(0, 3), ...past, ...roles.slice(3)];
export { timeline, responsibilities };
