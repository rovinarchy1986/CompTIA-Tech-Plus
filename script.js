const database = [
    {
        "id": 1,
        "q": "A user reports that their internet speed is much slower than expected. What is the first troubleshooting step?",
        "options": ["Reinstall the operating system", "Run a speed test", "Replace the router", "Disable the firewall", "Lower the monitor brightness"],
        "correct": "Run a speed test",
        "exp": "Running a speed test helps determine if the issue is with the ISP or local network configuration."
    },
    {
        "id": 2,
        "q": "A technician is configuring a home network. What is the best encryption protocol for securing Wi-Fi?",
        "options": ["WEP", "AES-128", "WPA3", "Open network", "802.1X"],
        "correct": "WPA3",
        "exp": "WPA3 provides the highest level of encryption and security for wireless networks."
    },
    {
        "id": 3,
        "q": "A user wants to upgrade their desktop to improve gaming performance. What component should they upgrade first?",
        "options": ["Graphics card", "CPU", "Hard drive", "Wi-Fi adapter", "Optical drive"],
        "correct": "Graphics card",
        "exp": "For gaming, the GPU has the biggest impact on performance."
    },
    {
        "id": 4,
        "q": "A technician replaces a desktop motherboard. What must be done before booting into Windows?",
        "options": ["Reinstall all applications", "Check that all power and data connections are secure", "Change the administrator password", "Format the hard drive", "Uninstall the antivirus software"],
        "correct": "Check that all power and data connections are secure",
        "exp": "Ensuring all components are properly connected prevents potential hardware issues."
    },
    {
        "id": 5,
        "q": "A user’s mobile phone battery drains quickly. Which setting should be adjusted first to extend battery life?",
        "options": ["Increase Bluetooth range", "Raise the screen resolution", "Use 5G instead of Wi-Fi", "Enable GPS tracking", "Lower the screen brightness"],
        "correct": "Lower the screen brightness",
        "exp": "Screen brightness is one of the biggest battery drains on mobile devices."
    },
    {
        "id": 6,
        "q": "A user needs to print from a laptop to a shared office printer, but the printer is connected to another computer. What is the best solution?",
        "options": ["Move the printer closer to the laptop", "Use a USB-to-Ethernet adapter", "Reinstall the printer driver", "Restart the printer spooler service", "Configure the printer as a network printer"],
        "correct": "Configure the printer as a network printer",
        "exp": "Network printers allow multiple devices to print without direct physical connections."
    },
    {
        "id": 7,
        "q": "A technician is troubleshooting a PC that is making a loud grinding noise. What is the most likely component causing this issue?",
        "options": ["A loose RAM module", "A failing cooling fan or hard drive", "An unstable GPU driver", "A damaged motherboard", "A faulty HDMI cable"],
        "correct": "A failing cooling fan or hard drive",
        "exp": "Mechanical components like fans and HDDs can produce grinding noises when failing."
    },
    {
        "id": 8,
        "q": "A user’s Wi-Fi keeps disconnecting randomly throughout the day. What is the most likely cause?",
        "options": ["A failing power supply", "An outdated processor", "A corrupted operating system", "Interference from nearby devices", "An external hard drive failure"],
        "correct": "Interference from nearby devices",
        "exp": "Wireless interference from devices like microwaves and other Wi-Fi networks can cause connectivity issues."
    },
    {
        "id": 9,
        "q": "A technician installs a new hard drive in a computer, but it does not appear in Windows Explorer. What is the best next step?",
        "options": ["Replace the SATA cable", "Reinstall Windows", "Initialize the drive in Disk Management", "Flash the BIOS", "Check the monitor connection"],
        "correct": "Initialize the drive in Disk Management",
        "exp": "A new drive needs to be initialized and formatted before it appears in Windows."
    },
    {
        "id": 10,
        "q": "A user is experiencing slow performance when copying files to an external USB drive. What is the most likely reason?",
        "options": ["The CPU is overheating", "The USB port is USB 2.0 instead of USB 3.0", "The firewall is blocking file transfers", "The monitor resolution is too high", "The RAM is faulty"],
        "correct": "The USB port is USB 2.0 instead of USB 3.0",
        "exp": "USB 2.0 has significantly lower transfer speeds compared to USB 3.0."
    },
    {
        "id": 11,
        "q": "A user needs to access the BIOS on their Windows 10 laptop, but it boots too quickly to press a key. What is another way to access the BIOS?",
        "options": ["Unplug the power cord while booting", "Press Ctrl + Alt + Del repeatedly", "Use the Windows Advanced Startup menu", "Uninstall and reinstall Windows", "Run chkdsk in the command prompt"],
        "correct": "Use the Windows Advanced Startup menu",
        "exp": "The Advanced Startup menu allows access to UEFI firmware settings when the boot process is too fast."
    },
    {
        "id": 12,
        "q": "A user complains that their desktop PC does not detect their new NVMe SSD. What is the best troubleshooting step?",
        "options": ["Check BIOS settings for NVMe support", "Replace the motherboard", "Reinstall the operating system", "Update the USB drivers", "Replace the network card"],
        "correct": "Check BIOS settings for NVMe support",
        "exp": "Some BIOS configurations may require enabling NVMe support or changing the boot mode."
    },
    {
        "id": 13,
        "q": "A technician is setting up a RAID 1 array. What is the primary benefit of this configuration?",
        "options": ["Redundancy", "Speed improvement", "Capacity increase", "Lower cost", "Single-drive operation"],
        "correct": "Redundancy",
        "exp": "RAID 1 mirrors data across two drives, providing fault tolerance."
    },
    {
        "id": 14,
        "q": "A user reports that their laptop keyboard is typing numbers instead of letters. What is the most likely cause?",
        "options": ["A failing motherboard", "Num Lock is enabled", "A malware infection", "A misconfigured firewall", "A faulty power adapter"],
        "correct": "Num Lock is enabled",
        "exp": "Enabling Num Lock on compact keyboards can cause some letter keys to function as a numeric keypad."
    },
    {
        "id": 15,
        "q": "A technician is installing a new graphics card in a gaming PC. The PC powers on but does not display any video output. What should be checked first?",
        "options": ["The CPU clock speed", "The BIOS version", "The hard drive partitions", "Power connections to the GPU", "The operating system settings"],
        "correct": "Power connections to the GPU",
        "exp": "High-performance GPUs often require additional power connectors from the PSU."
    },
    {
        "id": 16,
        "q": "A laptop’s battery percentage suddenly drops from 80% to 15%, and the laptop shuts down shortly after. What is the most likely cause?",
        "options": ["A misconfigured power plan", "A failing battery", "A slow Wi-Fi connection", "A corrupt boot sector", "A failing CPU"],
        "correct": "A failing battery",
        "exp": "A sudden drop in battery charge typically indicates a degraded or faulty battery."
    },
    {
        "id": 17,
        "q": "A company wants to provide wireless network access for employees and guests but keep them separate. What is the best way to achieve this?",
        "options": ["Use a single SSID for both employees and guests", "Manually assign static IP addresses", "Disable DHCP for guests", "Set up a guest network with VLAN separation", "Use MAC address filtering"],
        "correct": "Set up a guest network with VLAN separation",
        "exp": "VLANs keep traffic separate, ensuring security between employee and guest networks."
    },
    {
        "id": 18,
        "q": "A user reports that their desktop computer randomly restarts. A technician checks the Event Viewer and finds a “Kernel-Power” error. What is the most likely cause?",
        "options": ["A misconfigured firewall", "A corrupted operating system", "A failing power supply", "A faulty USB device", "An outdated graphics driver"],
        "correct": "A failing power supply",
        "exp": "A failing PSU can cause random reboots due to unstable power delivery."
    },
    {
        "id": 19,
        "q": "A customer complains that their laptop gets extremely hot and sometimes shuts down unexpectedly. What is the most likely cause?",
        "options": ["Dust buildup blocking airflow", "A failing graphics card", "A slow internet connection", "A corrupted operating system", "An outdated BIOS"],
        "correct": "Dust buildup blocking airflow",
        "exp": "Overheating is often caused by dust accumulation in cooling fans and vents, restricting airflow."
    },
    {
        "id": 20,
        "q": "A technician is troubleshooting a desktop computer that won’t power on. The power cable is connected, but pressing the power button does nothing. What should be checked first?",
        "options": ["Motherboard BIOS settings", "CPU thermal paste application", "Power supply switch position", "Monitor cable connection", "Hard drive health"],
        "correct": "Power supply switch position",
        "exp": "If a PC does not power on at all, checking the power switch on the power supply is a logical first step."
    },
    {
        "id": 21,
        "q": "A user accidentally deleted an important system file in Windows. What is the best way to recover it?",
        "options": ["Run System File Checker (SFC)", "Reinstall Windows", "Use Task Manager", "Disable the firewall", "Increase RAM"],
        "correct": "Run System File Checker (SFC)",
        "exp": "SFC /scannow scans and repairs missing or corrupted system files in Windows."
    },
    {
        "id": 22,
        "q": "A company needs to encrypt all files stored on employee laptops. What Windows feature should they use?",
        "options": ["Windows Defender", "File Compression", "System Restore", "CHKDSK", "BitLocker"],
        "correct": "BitLocker",
        "exp": "BitLocker encrypts entire drives to protect data from unauthorized access."
    },
    {
        "id": 23,
        "q": "A laptop user reports that their touchpad is unresponsive. What should the technician check first?",
        "options": ["The device’s RAM", "The CPU temperature", "The user’s Windows account settings", "Touchpad settings in Windows", "The Wi-Fi configuration"],
        "correct": "Touchpad settings in Windows",
        "exp": "The touchpad settings may be disabled, requiring a reconfiguration through Windows Settings or the function keys."
    },
    {
        "id": 24,
        "q": "A technician is troubleshooting a Linux system that fails to boot. Which command should they use to check the boot logs?",
        "options": ["dmesg", "ifconfig", "chkdsk", "ls -l", "ps -aux"],
        "correct": "dmesg",
        "exp": "The dmesg command displays system logs, including boot errors and hardware failures."
    },
    {
        "id": 25,
        "q": "A user installs a new software update and their system begins running extremely slow. What is the best troubleshooting step?",
        "options": ["Uninstall the update", "Increase the RAM", "Run a disk defragmentation", "Update the BIOS", "Disable Windows Defender"],
        "correct": "Uninstall the update",
        "exp": "If a software update causes performance issues, rolling back or uninstalling the update is the best initial troubleshooting step."
    },
    {
        "id": 26,
        "q": "A technician needs to transfer a large file between two Windows computers without using the internet. Which method is the most efficient?",
        "options": ["Using a USB flash drive", "Sending the file via email", "Uploading it to a cloud service", "Using an external hard drive", "Setting up a direct Ethernet connection"],
        "correct": "Setting up a direct Ethernet connection",
        "exp": "A direct Ethernet connection using an appropriate IP configuration provides the fastest and most secure method for large file transfers."
    },
    {
        "id": 27,
        "q": "A user’s Windows laptop shows a black screen after login. What should the technician check first?",
        "options": ["The display settings", "The user’s profile settings", "The system’s RAM", "The system restore settings", "The device’s GPU drivers"],
        "correct": "The device’s GPU drivers",
        "exp": "A corrupted GPU driver can prevent Windows from displaying graphics after login. Booting into Safe Mode to reinstall the driver is a common fix."
    },
    {
        "id": 28,
        "q": "A company is setting up a network and needs to assign IP addresses dynamically. Which protocol should they use?",
        "options": ["DNS", "DHCP", "NAT", "FTP", "ARP"],
        "correct": "DHCP",
        "exp": "The Dynamic Host Configuration Protocol (DHCP) automatically assigns IP addresses to devices on a network."
    },
    {
        "id": 29,
        "q": "A technician is troubleshooting a Mac that won’t boot past the Apple logo. What is the best first step?",
        "options": ["Reinstall macOS immediately", "Replace the hard drive", "Run a Windows repair disk", "Boot into macOS Recovery Mode", "Reset all user accounts"],
        "correct": "Boot into macOS Recovery Mode",
        "exp": "macOS Recovery Mode allows technicians to diagnose issues, repair disks, and reinstall macOS if necessary."
    },
    {
        "id": 30,
        "q": "A Windows user reports that their system frequently crashes with a “blue screen” error. Which tool should be used to analyze the crash logs?",
        "options": ["Event Viewer", "Task Manager", "Disk Management", "Device Manager", "Command Prompt"],
        "correct": "Event Viewer",
        "exp": "The Event Viewer logs system crashes and provides detailed information about the cause, helping diagnose BSOD errors."
    },
    {
        "id": 31,
        "q": "A laptop user complains that their Wi-Fi frequently disconnects. What is the most likely cause?",
        "options": ["A faulty Wi-Fi adapter", "An incorrect IP address", "A weak signal or interference", "A VPN interfering with the connection", "An outdated operating system"],
        "correct": "A weak signal or interference",
        "exp": "Wi-Fi issues are often caused by weak signals or interference from nearby devices. Changing the Wi-Fi channel or moving closer to the router can help."
    },
    {
        "id": 32,
        "q": "A technician installs a new GPU, but the system fails to boot. What is the most likely cause?",
        "options": ["The BIOS is outdated", "The RAM is incompatible", "The CPU is overheating", "The GPU requires additional power connectors", "The hard drive is failing"],
        "correct": "The GPU requires additional power connectors",
        "exp": "Many high-performance GPUs require additional power connectors from the PSU. If these are not connected, the system may fail to boot."
    },
    {
        "id": 33,
        "q": "A company needs to securely erase all data from a decommissioned SSD. What is the best method?",
        "options": ["Low-level formatting", "Running a chkdsk scan", "Disk defragmentation", "Performing a secure erase command", "Deleting all files manually"],
        "correct": "Performing a secure erase command",
        "exp": "Unlike HDDs, SSDs require a secure erase command to completely wipe all data, as standard formatting does not remove data from flash memory cells."
    },
    {
        "id": 34,
        "q": "A technician suspects that malware has infected a system and is preventing access to Task Manager. What is the best next step?",
        "options": ["Reboot into Safe Mode and run an antivirus scan", "Reinstall the operating system", "Manually delete all unknown processes", "Perform a System Restore", "Run disk cleanup"],
        "correct": "Reboot into Safe Mode and run an antivirus scan",
        "exp": "Safe Mode prevents most malware from running, allowing the technician to perform an effective antivirus scan."
    },
    {
        "id": 35,
        "q": "A user receives an error stating that a USB device is not recognized. What is the most likely cause?",
        "options": ["A USB power surge", "The USB device is formatted incorrectly", "The computer’s antivirus software is blocking it", "The CPU is overheating", "The USB driver is outdated"],
        "correct": "The USB driver is outdated",
        "exp": "If a USB device is not recognized, an outdated or corrupt driver is often the issue. Updating the driver can resolve this."
    },
    {
        "id": 36,
        "q": "A technician replaces a user’s HDD with an SSD. After installation, the user complains that performance has not improved significantly. What should be checked?",
        "options": ["The system’s SATA mode settings", "The SSD’s partition alignment", "The BIOS boot order", "The antivirus software settings", "The operating system’s page file configuration"],
        "correct": "The system’s SATA mode settings",
        "exp": "If the SATA mode is set to IDE instead of AHCI, the SSD will not perform optimally. AHCI mode enables features like Native Command Queuing (NCQ) and TRIM."
    },
    {
        "id": 37,
        "q": "A Windows system is experiencing slow boot times. Which tool should be used to analyze startup programs?",
        "options": ["chkdsk", "msconfig", "diskpart", "Event Viewer", "Device Manager"],
        "correct": "msconfig",
        "exp": "The System Configuration tool (msconfig) allows users to manage startup programs and services, which can help improve boot times."
    },
    {
        "id": 38,
        "q": "A user reports that their laptop screen randomly turns off, but the system remains powered on. What should the technician check first?",
        "options": ["The GPU driver settings", "The display’s refresh rate", "The power and sleep settings", "The system’s antivirus software", "The BIOS firmware version"],
        "correct": "The power and sleep settings",
        "exp": "If the screen turns off while the system remains on, it is likely due to the power settings, which may be configured to turn off the display after a short period of inactivity."
    },
    {
        "id": 39,
        "q": "A technician is setting up a RAID 5 array but notices that one of the disks is not being recognized in the BIOS. What should they check first?",
        "options": ["The power supply unit", "The disk’s file system", "The disk’s partition type", "The SATA or power cable connection", "The system’s antivirus settings"],
        "correct": "The SATA or power cable connection",
        "exp": "If the BIOS does not detect a drive, a loose or faulty SATA or power cable is the most likely issue."
    },
    {
        "id": 40,
        "q": "A user reports that their laptop’s battery drains extremely fast, even when fully charged. What is the most likely cause?",
        "options": ["The power adapter is faulty", "The battery is failing or degraded", "The CPU is overheating", "The RAM is faulty", "The hard drive is fragmented"],
        "correct": "The battery is failing or degraded",
        "exp": "Over time, lithium-ion batteries degrade and lose their ability to hold a charge, leading to rapid battery drain."
    },
    {
        "id": 41,
        "q": "A technician is troubleshooting a PC that restarts randomly during operation. Event Viewer shows a “kernel power” error. What should be checked first?",
        "options": ["Power supply stability", "Overheating CPU", "Corrupted system files", "Outdated BIOS firmware", "Failing hard drive"],
        "correct": "Power supply stability",
        "exp": "A “kernel power” error in Event Viewer typically indicates an unexpected power loss, often due to an unstable or failing power supply, which should be checked first."
    },
    {
        "id": 42,
        "q": "A laptop’s display shows colored lines and artifacts after booting. The issue persists on an external monitor. What is the most likely cause?",
        "options": ["Faulty display cable", "Corrupted display driver", "Failing GPU", "Incorrect refresh rate", "Loose RAM modules"],
        "correct": "Failing GPU",
        "exp": "Artifacts on both the laptop display and an external monitor indicate a problem with the GPU, as it handles rendering for both outputs, suggesting a hardware failure."
    },
    {
        "id": 43,
        "q": "A workstation cannot connect to a file server on the same subnet. The server is pingable, but file sharing is inaccessible. What is the most likely cause?",
        "options": ["Incorrect subnet mask", "Blocked SMB port", "Disabled file sharing service", "Faulty Ethernet cable", "Incorrect DNS settings"],
        "correct": "Blocked SMB port",
        "exp": "If the server is pingable but file sharing is inaccessible, the Server Message Block (SMB) port (e.g., 445) is likely blocked by a firewall, preventing file sharing access."
    },
    {
        "id": 44,
        "q": "A user reports that their wireless mouse lags intermittently. The mouse uses a USB receiver, and other USB devices work fine. What should the technician try first?",
        "options": ["Replace the mouse batteries", "Update the mouse driver", "Change the USB port", "Adjust the mouse polling rate", "Re-pair the mouse with the receiver"],
        "correct": "Re-pair the mouse with the receiver",
        "exp": "Intermittent lagging in a wireless mouse is often due to a disrupted connection between the mouse and its USB receiver. Re-pairing the mouse can restore a stable connection."
    },
    {
        "id": 45,
        "q": "A technician is troubleshooting a PC that boots slowly and shows high disk usage. Task Manager indicates a third-party application is consuming resources. What is the next step?",
        "options": ["Run a malware scan", "Update the application", "Reinstall the operating system", "Disable the application at startup", "Replace the hard drive"],
        "correct": "Disable the application at startup",
        "exp": "High disk usage from a third-party application causing slow boot times is best addressed by disabling the application from starting automatically, reducing resource consumption."
    },
    {
        "id": 46,
        "q": "A network printer is not responding to print jobs from multiple workstations. The printer is online, and its IP address is reachable via ping. What should be checked next?",
        "options": ["Printer driver version", "Spooler service status", "Firewall port settings", "Printer’s default gateway", "Toner cartridge level"],
        "correct": "Spooler service status",
        "exp": "If the printer is reachable but not processing jobs, the print spooler service on the workstations or print server may be stalled or stopped, preventing print job submission."
    },
    {
        "id": 47,
        "q": "A user reports that their laptop shuts down randomly during heavy workloads. The fan is running, and vents are clear. What should the technician check first?",
        "options": ["Thermal paste application", "Battery health", "Power adapter voltage", "BIOS power settings", "Hard drive errors"],
        "correct": "Thermal paste application",
        "exp": "Random shutdowns during heavy workloads are often due to overheating, which can result from degraded or improperly applied thermal paste on the CPU or GPU."
    },
    {
        "id": 48,
        "q": "A workstation displays a “No Boot Device Found” error after a power outage. The BIOS detects the SSD. What is the most likely cause?",
        "options": ["Loose SATA cable", "Failed power supply", "Incorrect BIOS settings", "Corrupted bootloader", "Faulty SSD firmware"],
        "correct": "Corrupted bootloader",
        "exp": "A power outage can corrupt the bootloader on the SSD, preventing the system from locating the operating system, even though the BIOS detects the drive."
    },
    {
        "id": 49,
        "q": "A technician is configuring a virtual desktop for remote employees. Which protocol should be used for secure remote access to the virtual desktop?",
        "options": ["VNC", "SSH", "RDP", "Telnet", "FTP"],
        "correct": "RDP",
        "exp": "Remote Desktop Protocol (RDP) is commonly used for secure access to virtual desktops, providing encrypted communication and robust remote control features."
    },
    {
        "id": 50,
        "q": "A user reports slow performance on a cloud-based application. The application is hosted on a shared virtual server. What is the most likely cause?",
        "options": ["Insufficient VM resources", "Network latency", "Overloaded host server", "Incorrect user permissions", "Outdated application version"],
        "correct": "Overloaded host server",
        "exp": "Slow performance in a shared virtual server environment is often due to the host server being overloaded with multiple VMs, causing resource contention."
    },
    {
        "id": 51,
        "q": "A technician is setting up a virtual machine for a developer. The VM requires isolated network access for testing. Which network setting should be configured?",
        "options": ["Bridged", "NAT", "Host-only", "Internal", "Custom"],
        "correct": "Host-only",
        "exp": "Host-only networking isolates the VM’s network from external connections, allowing communication only with the host system, which is ideal for secure testing environments."
    },
    {
        "id": 52,
        "q": "A company is migrating its email server to a cloud provider. The technician needs to ensure high availability. Which cloud model should be implemented?",
        "options": ["IaaS", "PaaS", "SaaS", "Hybrid cloud", "Public cloud"],
        "correct": "Hybrid cloud",
        "exp": "A hybrid cloud combines on-premises infrastructure with cloud resources, allowing for high availability by maintaining critical services locally while leveraging cloud scalability and redundancy."
    },
    {
        "id": 53,
        "q": "A technician is configuring a RAID array for a small business server requiring redundancy and performance. Which RAID level should be selected?",
        "options": ["RAID 0", "RAID 10", "RAID 1", "RAID 6", "RAID 5"],
        "correct": "RAID 10",
        "exp": "RAID 10 combines mirroring (redundancy) and striping (performance), making it ideal for a small business server needing both fault tolerance and fast data access."
    },
    {
        "id": 54,
        "q": "A printer is producing faded prints despite a full toner cartridge. The technician has cleaned the print heads. What is the next step?",
        "options": ["Replace the fuser assembly", "Update the printer firmware", "Calibrate the printer", "Check the transfer belt", "Replace the imaging drum"],
        "correct": "Replace the imaging drum",
        "exp": "Faded prints in a laser printer, despite a full toner cartridge, are often caused by a worn-out imaging drum, which fails to properly transfer toner to the paper."
    },
    {
        "id": 55,
        "q": "A technician is installing a new GPU in a workstation. The system powers on, but there is no display output. The GPU is receiving power. What should be checked first?",
        "options": ["Monitor cable connection", "GPU driver installation", "PCIe slot compatibility", "Power supply connectors", "BIOS display settings"],
        "correct": "PCIe slot compatibility",
        "exp": "If the GPU is powered but produces no display, the PCIe slot may not be compatible (e.g., incorrect version or insufficient lanes). Checking the slot compatibility ensures the GPU is properly connected to the motherboard."
    },
    {
        "id": 56,
        "q": "A user reports that their desktop’s USB 3.0 ports are only providing USB 2.0 speeds. The devices are USB 3.0 compatible. What is the most likely cause?",
        "options": ["Outdated USB drivers", "Faulty USB cable", "Incorrect BIOS settings", "Insufficient power supply", "Incompatible USB hub"],
        "correct": "Outdated USB drivers",
        "exp": "USB 3.0 ports operating at USB 2.0 speeds are often caused by outdated or missing USB 3.0 drivers, which prevent the system from utilizing the full capabilities of the USB 3.0 controller."
    },
    {
        "id": 57,
        "q": "A workstation fails to power on after a RAM upgrade. The technician verifies the RAM is compatible. What should be checked next?",
        "options": ["Power supply wattage", "Motherboard BIOS version", "CPU socket alignment", "RAM seating in slots", "Case power switch"],
        "correct": "RAM seating in slots",
        "exp": "Improperly seated RAM is a common cause of a system failing to power on after a RAM upgrade. Ensuring the RAM is fully inserted and locked in place is the next troubleshooting step."
    },
    {
        "id": 58,
        "q": "A laptop user reports that their screen is very dim, but the backlight is functioning. What should be adjusted first?",
        "options": ["Brightness settings in the OS", "Refresh rate in display settings", "Resolution settings", "GPU driver settings", "BIOS display configuration"],
        "correct": "Brightness settings in the OS",
        "exp": "A dim screen with a functioning backlight is typically caused by low brightness settings in the operating system, which should be the first adjustment made."
    },
    {
        "id": 59,
        "q": "A technician is troubleshooting a network issue where a device cannot obtain an IP address. Which service should be checked?",
        "options": ["DNS", "DHCP", "NAT", "FTP", "SNMP"],
        "correct": "DHCP",
        "exp": "The Dynamic Host Configuration Protocol (DHCP) service is responsible for assigning IP addresses to devices. If a device cannot obtain an IP, the DHCP server or its configuration should be checked."
    },
    {
        "id": 60,
        "q": "A user reports that their external hard drive is making a clicking sound and is not recognized by the system. What is the most likely cause?",
        "options": ["Corrupted file system", "Insufficient power to the drive", "Physical failure of the drive", "Outdated USB drivers", "Incorrect partition type"],
        "correct": "Physical failure of the drive",
        "exp": "A clicking sound from a hard drive often indicates a physical failure of the internal components, such as the read/write heads or the spindle motor."
    },
    {
        "id": 61,
        "q": "A technician needs to configure a printer for a small office that will be used by multiple users over a wireless network. Which connection method is best?",
        "options": ["USB", "Bluetooth", "Wi-Fi", "Ethernet", "Parallel"],
        "correct": "Wi-Fi",
        "exp": "Wi-Fi allows multiple users to connect and print to a shared printer over a wireless network, providing convenience and flexibility for a small office environment."
    },
    {
        "id": 62,
        "q": "A user complains that their laptop battery is swelling. What should the technician do immediately?",
        "options": ["Charge the battery to 100%", "Continue using the laptop", "Replace the battery and dispose of the old one safely", "Recycle the battery in a regular bin", "Update the BIOS to fix the swelling"],
        "correct": "Replace the battery and dispose of the old one safely",
        "exp": "A swelling battery is a safety hazard and should be replaced immediately. Proper disposal is crucial to prevent environmental damage and potential fire risks."
    },
    {
        "id": 63,
        "q": "A technician is setting up a new server and wants to ensure that it has redundant power. What should be used?",
        "options": ["A single high-wattage PSU", "Two PSUs connected to the same circuit", "A UPS and two PSUs connected to separate circuits", "A surge protector and one PSU", "A backup generator"],
        "correct": "A UPS and two PSUs connected to separate circuits",
        "exp": "Using two PSUs connected to separate circuits, along with a UPS, provides the highest level of power redundancy, ensuring the server remains operational during power failures."
    },
    {
        "id": 64,
        "q": "A workstation’s screen flickers when the laptop is moved. What is the most likely cause?",
        "options": ["Failing GPU", "Loose display cable", "Outdated display driver", "Incorrect refresh rate", "Failing backlight"],
        "correct": "Loose display cable",
        "exp": "A flickering screen that occurs when the laptop is moved often indicates a loose or damaged internal display cable, which connects the screen to the motherboard."
    },
    {
        "id": 65,
        "q": "A technician is troubleshooting a PC that has no sound. The speakers are connected and powered on. What should be checked first?",
        "options": ["Sound settings in the OS", "Audio driver installation", "Physical connection of the speakers", "BIOS audio settings", "The sound card hardware"],
        "correct": "Sound settings in the OS",
        "exp": "Checking the OS sound settings, such as volume levels and the default playback device, is the first logical step when troubleshooting no sound issues."
    },
    {
        "id": 66,
        "q": "A user reports that their computer is running slow and they hear a clicking sound. What is the most likely cause?",
        "options": ["Failing hard drive", "Overheating CPU", "Insufficient RAM", "Outdated GPU driver", "Corrupted system files"],
        "correct": "Failing hard drive",
        "exp": "A clicking sound and slow performance are classic signs of a failing hard drive, which can lead to data loss and system instability."
    },
    {
        "id": 67,
        "q": "A technician is setting up a new network and wants to prevent unauthorized access to the Wi-Fi. What is the most effective method?",
        "options": ["Changing the SSID", "Disabling SSID broadcast", "Using WPA3 encryption with a strong password", "Enabling MAC address filtering", "Using a hidden network"],
        "correct": "Using WPA3 encryption with a strong password",
        "exp": "WPA3 provides the strongest encryption and security for wireless networks. Combining it with a strong password is the most effective way to prevent unauthorized access."
    },
    {
        "id": 68,
        "q": "A user complains that their printer is printing blank pages. The toner cartridge is new. What should the technician check?",
        "options": ["Toner level in the printer", "The printer’s imaging drum", "The printer’s fuser", "The printer’s driver settings", "The printer’s connectivity"],
        "correct": "The printer’s imaging drum",
        "exp": "If a printer with a new toner cartridge prints blank pages, the imaging drum may not be functioning correctly, preventing the transfer of toner to the paper."
    },
    {
        "id": 69,
        "q": "A technician is troubleshooting a laptop that won’t connect to any Wi-Fi networks. The Wi-Fi is enabled. What should be checked next?",
        "options": ["The laptop’s Wi-Fi antenna connections", "The Wi-Fi router’s settings", "The laptop’s Wi-Fi driver", "The laptop’s IP configuration", "The laptop’s BIOS settings"],
        "correct": "The laptop’s Wi-Fi driver",
        "exp": "If a laptop cannot connect to any Wi-Fi networks even when enabled, a faulty or outdated Wi-Fi driver is a common cause and should be checked next."
    },
    {
        "id": 70,
        "q": "A workstation is displaying a “Disk Boot Failure” error. What should the technician check first?",
        "options": ["The hard drive connection", "The BIOS boot order", "The system’s RAM", "The CPU temperature", "The power supply"],
        "correct": "The BIOS boot order",
        "exp": "A “Disk Boot Failure” error often occurs if the BIOS is trying to boot from a device that does not contain an operating system. Checking the boot order is the first step."
    },
    {
        "id": 71,
        "q": "A technician is setting up a new PC and needs to install a printer. The printer is not recognized by the OS. What should they do?",
        "options": ["Replace the printer cable", "Download and install the correct driver from the manufacturer’s website", "Restart the computer", "Check the printer’s power", "Try a different USB port"],
        "correct": "Download and install the correct driver from the manufacturer’s website",
        "exp": "If a printer is not recognized, installing the correct driver ensures that the operating system can communicate with and utilize the printer’s features."
    },
    {
        "id": 72,
        "q": "A user reports that their computer is taking a long time to boot. Task Manager shows high disk usage from “System”. What is the most likely cause?",
        "options": ["Malware infection", "Windows updates being installed in the background", "Failing hard drive", "Insufficient RAM", "Overheating CPU"],
        "correct": "Windows updates being installed in the background",
        "exp": "High disk usage from the “System” process during boot is often due to Windows updates being installed or processed in the background."
    },
    {
        "id": 73,
        "q": "A technician is troubleshooting a network where devices can ping each other but cannot access the internet. What should be checked?",
        "options": ["DNS settings", "IP address configuration", "Subnet mask", "Gateway address", "Physical connection to the router"],
        "correct": "Gateway address",
        "exp": "If devices can communicate locally but not access the internet, an incorrect or missing default gateway address prevents traffic from leaving the local network."
    },
    {
        "id": 74,
        "q": "A user complains that their computer is making a loud whirring sound. What is the most likely cause?",
        "options": ["A failing hard drive", "A failing cooling fan", "A faulty GPU", "A damaged motherboard", "A loose RAM module"],
        "correct": "A failing cooling fan",
        "exp": "A loud whirring sound is often caused by a failing cooling fan, which may be struggling to maintain its speed or has developed a mechanical issue."
    },
    {
        "id": 75,
        "q": "A technician is installing a new CPU. After installation, the system powers on for a few seconds and then shuts down. What is the most likely cause?",
        "options": ["Incorrect CPU seating", "Insufficient thermal paste", "Incompatible motherboard", "Failing PSU", "Loose RAM"],
        "correct": "Insufficient thermal paste",
        "exp": "Insufficient or improperly applied thermal paste can cause the CPU to overheat rapidly, triggering a safety shutdown shortly after the system powers on."
    },
    {
        "id": 76,
        "q": "A workstation’s screen is showing a distorted image with horizontal lines. What should the technician check first?",
        "options": ["The display cable", "The GPU driver", "The refresh rate", "The monitor’s settings", "The system’s RAM"],
        "correct": "The display cable",
        "exp": "A distorted image with lines is often caused by a loose or damaged display cable, which should be the first component checked."
    },
    {
        "id": 77,
        "q": "A technician is troubleshooting a laptop that has a very short battery life. What should they recommend?",
        "options": ["Replace the battery", "Update the BIOS", "Lower the screen brightness", "Disable Wi-Fi when not in use", "All of the above"],
        "correct": "All of the above",
        "exp": "Improving battery life can involve replacing a degraded battery, updating firmware, and adjusting settings like brightness and wireless connectivity to reduce power consumption."
    },
    {
        "id": 78,
        "q": "A technician is troubleshooting a desktop computer that randomly displays a BSOD. The error message is “MEMORY_MANAGEMENT”. What should be checked first?",
        "options": ["The system’s RAM", "The hard drive", "The GPU", "The CPU", "The BIOS"],
        "correct": "The system’s RAM",
        "exp": "A “MEMORY_MANAGEMENT” BSOD error is typically caused by faulty or incompatible RAM modules, which should be tested for errors."
    },
    {
        "id": 79,
        "q": "A user reports that their external hard drive is not being detected by the computer. What should the technician check first?",
        "options": ["The USB cable connection", "The drive’s power switch", "The USB port on the computer", "The drive’s status in Disk Management", "All of the above"],
        "correct": "All of the above",
        "exp": "Troubleshooting an undetected external drive involves checking physical connections, power status, and how the system recognizes the device in management tools."
    },
    {
        "id": 80,
        "q": "A technician is troubleshooting a PC that has slow network speeds. The network cable is fine. What should be checked next?",
        "options": ["The network adapter driver", "The router’s settings", "The network speed in Task Manager", "The system’s antivirus software", "The BIOS network settings"],
        "correct": "The network adapter driver",
        "exp": "An outdated or corrupt network adapter driver can cause slow network speeds. Updating the driver can often resolve these performance issues."
    },
    {
        "id": 81,
        "q": "A user’s laptop keyboard is missing several keys. What is the most cost-effective solution?",
        "options": ["Replace the entire laptop", "Replace the laptop keyboard", "Use an external USB keyboard", "Attempt to glue the keys back on", "Reinstall the keyboard driver"],
        "correct": "Replace the laptop keyboard",
        "exp": "Replacing only the internal keyboard is much cheaper than a whole new laptop and more professional/permanent than using an external one."
    },
    {
        "id": 82,
        "q": "A technician wants to verify if a server is reachable across a network using its IP address. Which command should they use?",
        "options": ["ipconfig", "nslookup", "ping", "tracert", "netstat"],
        "correct": "ping",
        "exp": "The ping command is the standard tool for testing reachability and network latency to a specific IP or hostname."
    },
    {
        "id": 83,
        "q": "What is the primary purpose of a S.M.A.R.T. error message during boot?",
        "options": ["The RAM is full", "The CPU is too hot", "The hard drive is likely to fail soon", "The BIOS needs an update", "The power supply is failing"],
        "correct": "The hard drive is likely to fail soon",
        "exp": "Self-Monitoring, Analysis, and Reporting Technology (S.M.A.R.T.) monitors drive health and warns of impending mechanical failure."
    },
    {
        "id": 84,
        "q": "A user can no longer see their office Wi-Fi network in the list of available networks, but colleagues are connected. What should the technician check first?",
        "options": ["The router power", "The laptop's physical Wi-Fi switch or Airplane Mode", "The DHCP server", "The DNS settings", "The ISP status"],
        "correct": "The laptop's physical Wi-Fi switch or Airplane Mode",
        "exp": "If others are connected, the network is up. The problem is specific to the user's device, often a disabled Wi-Fi card."
    },
    {
        "id": 85,
        "q": "Which component is most likely at fault if a computer's time and date reset every time it is unplugged?",
        "options": ["The PSU", "The CMOS battery", "The RAM", "The CPU fan", "The Windows Time Service"],
        "correct": "The CMOS battery",
        "exp": "The CMOS battery maintains BIOS/UEFI settings and the system clock when the main power is removed."
    },
    {
        "id": 86,
        "q": "A technician needs to connect a mobile device to a car's audio system wirelessly. Which technology should they use?",
        "options": ["NFC", "Infrared", "Bluetooth", "Wi-Fi Direct", "802.11ax"],
        "correct": "Bluetooth",
        "exp": "Bluetooth is the standard for short-range wireless audio and data transmission between mobile devices and peripherals."
    },
    {
        "id": 87,
        "q": "A user wants to ensure that their data remains safe if their laptop is stolen. Which of the following is most effective?",
        "options": ["Setting a BIOS password", "Using a screensaver lock", "Full disk encryption", "Setting a strong Windows password", "Using a Kensington lock"],
        "correct": "Full disk encryption",
        "exp": "Full disk encryption (like BitLocker) ensures that even if the drive is removed and put in another PC, the data remains unreadable."
    },
    {
        "id": 88,
        "q": "Technicians use various server roles to handle DNS, DHCP, file sharing, and printing. Which role is not part of standard server roles in the objectives?",
        "options": ["Web server", "Load balancer", "Mail server", "Print server", "AAA server"],
        "correct": "Load balancer",
        "exp": "Load balancers appear under “Internet appliances,” not server roles."
    },
    {
        "id": 89,
        "q": "A laptop repeatedly drops its Wi-Fi connection when the user moves between rooms. The router broadcasts both 2.4 GHz and 5 GHz. What is the most likely cause?",
        "options": ["WPA2 protocol causing roaming hesitation", "Hidden SSID", "Battery saver mode disabling Wi-Fi", "DHCP lease time too short", "5 GHz band losing range as the user moves away"],
        "correct": "5 GHz band losing range as the user moves away",
        "exp": "5 GHz signals have shorter range and poorer wall penetration. Roaming issues occur when the laptop disconnects from the weaker band."
    },
    {
        "id": 90,
        "q": "A smartphone user complains their battery drains rapidly even with light use. The device is 18 months old and shows unexpected shutdowns at 20–30% battery. What should the technician do first?",
        "options": ["Replace the entire device under warranty", "Enable airplane mode to reduce battery usage", "Check battery health statistics and replace the battery if degraded", "Disable background sync for all apps", "Perform a factory reset"],
        "correct": "Check battery health statistics and replace the battery if degraded",
        "exp": "Battery degradation is common after 12–24 months. A battery health check aligns with mobile hardware troubleshooting before software resets."
    },
    {
        "id": 91,
        "q": "A technician is troubleshooting a workstation that cannot reach any websites by name but can ping 8.8.8.8. Which service is likely failing?",
        "options": ["DHCP", "DNS", "FTP", "SNMP", "SSH"],
        "correct": "DNS",
        "exp": "DNS (Domain Name System) is responsible for resolving hostnames to IP addresses. If you can ping an IP but not a name, DNS is the issue."
    },
    {
        "id": 92,
        "q": "A user reports they can access local file shares but cannot access the internet. A technician runs ipconfig and sees a Gateway of 0.0.0.0. What is the most likely cause?",
        "options": ["Faulty DNS server", "Duplicate IP address", "Incorrect Default Gateway configuration", "Disabled NIC", "Expired DHCP lease"],
        "correct": "Incorrect Default Gateway configuration",
        "exp": "The Default Gateway is the path out of the local network. If it is missing or incorrect, internet traffic cannot be routed externally."
    },
    {
        "id": 93,
        "q": "Which of the following is a 'Bare Metal' hypervisor that runs directly on the hardware?",
        "options": ["Type 1 Hypervisor", "Type 2 Hypervisor", "VirtualBox", "VMware Workstation", "Windows Sandbox"],
        "correct": "Type 1 Hypervisor",
        "exp": "Type 1 hypervisors run directly on the system hardware without an underlying operating system, offering better performance for servers."
    },
    {
        "id": 94,
        "q": "A technician wants to isolate a virtual machine so that it can only communicate with other virtual machines on the same host. Which networking mode should be used?",
        "options": ["Bridged", "NAT", "Internal/Private", "Public", "Community"],
        "correct": "Internal/Private",
        "exp": "Internal or Private networking isolates VMs from both the host system and the physical network, allowing only VM-to-VM communication."
    },
    {
        "id": 95,
        "q": "A technician is using a tone generator and probe. Which task are they likely performing?",
        "options": ["Testing for packet loss", "Identifying a specific cable in a crowded punch-down block", "Measuring cable length", "Configuring a VLAN", "Checking for EMI interference"],
        "correct": "Identifying a specific cable in a crowded punch-down block",
        "exp": "A tone generator and probe (toner probe) is used to trace cables and locate where a specific wire terminates."
    },
    {
        "id": 96,
        "q": "Which technology allows a single physical CPU to appear as two logical processors to the operating system?",
        "options": ["Overclocking", "Virtualization Support (VT-x)", "Hyper-threading", "Dual-channeling", "Integrated GPU"],
        "correct": "Hyper-threading",
        "exp": "Intel's Hyper-threading (or AMD's SMT) allows a single core to handle two threads simultaneously, appearing as two logical cores."
    },
    {
        "id": 97,
        "q": "A cloud computing model where a customer handles the OS and software while the provider handles the hardware and power is known as:",
        "options": ["SaaS", "PaaS", "IaaS", "DaaS", "Public Cloud"],
        "correct": "IaaS",
        "exp": "Infrastructure as a Service (IaaS) provides the fundamental compute, storage, and networking resources; the user manages the OS and apps."
    },
    {
        "id": 98,
        "q": "A technician sees an IP address of 169.254.10.55 on a computer. What does this indicate?",
        "options": ["The computer is on a private Class B network", "The computer cannot reach the DHCP server", "The DNS server is down", "The network cable is unplugged", "The computer is using a static IP"],
        "correct": "The computer cannot reach the DHCP server",
        "exp": "An address starting with 169.254.x.x is an APIPA address, assigned by Windows when a DHCP server is unreachable."
    },
    {
        "id": 99,
        "q": "Which tool is used to test the physical pins of a NIC to ensure it can send and receive signals?",
        "options": ["Multimeter", "Loopback plug", "Crimper", "Cable tester", "Punchdown tool"],
        "correct": "Loopback plug",
        "exp": "A loopback plug redirects the output signal back into the input to test the functionality of a network port."
    },
    {
        "id": 100,
        "q": "What is the primary requirement for a 'Heavy' Virtualization workstation?",
        "options": ["High-end GPU", "Maximum RAM and CPU cores", "Mechanical HDD for storage", "Liquid cooling", "Multiple monitors"],
        "correct": "Maximum RAM and CPU cores",
        "exp": "Virtualization is extremely resource-intensive for the CPU and Memory, as each VM requires its own allocated share of both."
    }
];

let currentSession = [];
let currentIndex = 0;
let score = 0;

function initQuiz() {
    // Shuffle and pick 20 random questions from the database
    currentSession = [...database].sort(() => 0.5 - Math.random()).slice(0, 20);
    currentIndex = 0;
    score = 0;
    renderQuestion();
}

function renderQuestion() {
    const q = currentSession[currentIndex];
    document.getElementById('qNumber').innerText = `Question ${currentIndex + 1} of 20`;
    document.getElementById('questionText').innerText = q.q;
    document.getElementById('currentScore').innerText = `Score: ${score}`;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    // Shuffling the options so the correct answer isn't always in the same spot
    const shuffledOptions = [...q.options].sort(() => 0.5 - Math.random());
    
    shuffledOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt, btn);
        optionsDiv.appendChild(btn);
    });

    // Reset UI for the new question
    document.getElementById('feedbackBox').style.display = 'none';
    document.getElementById('nextBtn').classList.remove('visible');
    updateProgress();
}

function checkAnswer(selected, btn) {
    const q = currentSession[currentIndex];
    const allButtons = document.querySelectorAll('.option-btn');
    const feedbackBox = document.getElementById('feedbackBox');
    const resultText = document.getElementById('resultText');
    const explanationText = document.getElementById('explanationText');

    // Prevent clicking other options after choosing
    allButtons.forEach(b => b.disabled = true);

    if (selected === q.correct) {
        btn.classList.add('correct');
        resultText.innerText = "✅ Correct!";
        resultText.style.color = "var(--success)";
        score++;
    } else {
        btn.classList.add('incorrect');
        resultText.innerText = "❌ Incorrect";
        resultText.style.color = "var(--error)";
        // Show which one was actually correct
        allButtons.forEach(b => {
            if (b.innerText === q.correct) b.classList.add('correct');
        });
    }

    explanationText.innerText = q.exp;
    feedbackBox.style.display = 'block';
    document.getElementById('nextBtn').classList.add('visible');
    document.getElementById('currentScore').innerText = `Score: ${score}`;
}

function handleNext() {
    currentIndex++;
    if (currentIndex < currentSession.length) {
        renderQuestion();
    } else {
        showSummary();
    }
}

function updateProgress() {
    const percent = ((currentIndex) / 20) * 100;
    document.getElementById('progressFill').style.width = percent + '%';
}

function showSummary() {
    const percent = Math.round((score / 20) * 100);
    let message = percent >= 70 ? "Great job! You're ready." : "Keep studying!";
    
    document.getElementById('quizApp').innerHTML = `
        <div class="card summary-card">
            <h2>Quiz Complete!</h2>
            <div style="font-size: 3rem; margin: 1rem 0;">${score} / 20</div>
            <p style="font-size: 1.2rem;">Your score: <strong>${percent}%</strong></p>
            <p>${message}</p>
            <button class="restart-btn" onclick="location.reload()">Start New Session</button>
        </div>
    `;
    document.getElementById('progressFill').style.width = '100%';
}

// Start the app
initQuiz();
