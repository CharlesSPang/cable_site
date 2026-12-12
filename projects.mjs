export const copperOhms = [4.016, 2.525, 1.588];
// Reference designs describe purchasing criteria, not tested TELAROS models.
export const projects = [
  {
    title: "Wire a home office",
    path: ["Router or switch", "RJ45 patch cord", "Computer or dock"],
    problem: "A fast internet plan still feels slow at the desk.",
    steps: [
      "Read the negotiated link speed in the computer’s network settings. If a gigabit port shows 100 Mbps, reseat both ends and test a known-good short cord.",
      "Map every section, including wall jacks, switches and the desk dock. A 1 Gbps dock sets the limit even with a faster switch.",
      "Measure the perimeter route with the desk at its highest position. Keep enough space for the latch and avoid tight bends at furniture edges.",
    ],
    mark: "Category & jacket",
    evidence:
      "Read the full jacket legend. Match the category and conductor material to a test report for the exact assembly. For fixed runs, verify the required fire rating separately. A category marking alone says nothing about outdoor exposure.",
    options: [
      [
        "Cat5e patch",
        "Existing gigabit equipment",
        "100 MHz",
        "RJ45 × 2",
        "Reuse a compliant link if it negotiates at the expected speed.",
      ],
      [
        "Cat6 patch",
        "New desk connections",
        "250 MHz",
        "RJ45 × 2",
        "Check all four pairs and the bend clearance behind the dock.",
      ],
      [
        "Cat6A patch",
        "10 GbE equipment",
        "500 MHz",
        "RJ45 × 2",
        "For a 100 m 10GBASE-T channel, specify Cat6A across the entire path.",
      ],
    ],
  },
  {
    title: "Set up a gaming room",
    path: ["Console or PC", "HDMI Type A", "TV or receiver"],
    problem: "The display supports 120 Hz, but the console only offers 60 Hz.",
    steps: [
      "Find the exact port that supports the target mode. On some TVs, only two inputs accept a 4K/120 signal. Enable enhanced input mode if needed.",
      "Connect the console directly and check the active resolution and refresh rate. Add the receiver only after the direct path works.",
      "Test HDR and variable refresh rate separately. For a directional active cable, put the source end at the console and the display end at the screen.",
    ],
    mark: "HDMI verification",
    evidence:
      "Scan the official certification label using the method specified by HDMI Licensing Administrator. Match the displayed brand, model and length to the package. Check each device’s supported modes independently.",
    options: [
      [
        "High Speed HDMI",
        "1080p playback",
        "Up to 10.2 Gbps",
        "Type A × 2",
        "Check the device manual for supported color depth and refresh rate.",
      ],
      [
        "Premium High Speed HDMI",
        "4K at 60 Hz",
        "Up to 18 Gbps",
        "Type A × 2",
        "Verify the Premium label. Some HDR combinations need additional bandwidth.",
      ],
      [
        "Ultra High Speed HDMI",
        "4K at 120 Hz",
        "Up to 48 Gbps",
        "Type A × 2",
        "Check certification for the exact length and test the full signal chain.",
      ],
    ],
  },
  {
    title: "Connect a stereo system",
    path: ["Analog output", "Shielded interconnect", "Line input"],
    problem: "The plugs fit, but the music sounds distorted or very quiet.",
    steps: [
      "Read the labels on both devices. A turntable with a PHONO output needs a compatible phono stage. For a built-in preamp set to LINE, use a line input.",
      "Run signal leads away from AC adapters. Check that the red plug carries the right channel and the white plug carries the left.",
      "Start with low volume. Swap channels at the source with power off to isolate a faulty lead or input.",
    ],
    mark: "Signal compatibility",
    evidence:
      "Check the device manual for signal level and channel count. RCA describes a connector. A digital coaxial jack and an analog line input can look identical. Ask for shield construction and plug dimensions.",
    options: [
      [
        "Stereo RCA",
        "CD player or LINE output",
        "Two analog channels",
        "Dual RCA → dual RCA",
        "Use AUX or LINE IN. A raw phono cartridge needs a phono stage.",
      ],
      [
        "Stereo breakout",
        "Laptop headphone output",
        "Two analog channels",
        "3.5 mm TRS → dual RCA",
        "Use a stereo analog output. USB-C may require an external DAC.",
      ],
      [
        "Subwoofer lead",
        "Powered subwoofer",
        "One LFE channel",
        "RCA → RCA",
        "Match SUB OUT to the powered subwoofer’s LFE input, never a speaker terminal.",
      ],
    ],
  },
  {
    title: "Plan a speaker run",
    path: ["Amplifier", "Two-conductor wire", "Passive speaker"],
    problem:
      "The speakers are across the room and the wire has to follow the walls.",
    steps: [
      "Measure each channel independently, including vertical sections and termination slack. A pair of speakers needs two separate runs.",
      "Check the amplifier’s supported impedance and the speaker manual. Compare the round-trip resistance of each gauge at your longest distance.",
      "Confirm that the terminals accept the chosen gauge. With the amplifier off, match polarity and check for stray strands before powering up.",
    ],
    mark: "In-wall listings",
    evidence:
      "Ask for the exact jacket designation, manufacturer and file number. Check the listing in UL Product iQ and confirm the route with a local installer. A CL2 designation does not automatically cover a plenum.",
    options: [
      [
        "16 AWG copper",
        "Compact speakers",
        copperOhms[0] + " Ω per 1,000 ft",
        "Bare wire pair",
        "Check spring clip capacity. Compare loop resistance against your amplifier guidance.",
      ],
      [
        "14 AWG copper",
        "Longer room routes",
        copperOhms[1] + " Ω per 1,000 ft",
        "Bare wire pair",
        "Allow room for the larger jacket. Check in-wall requirements separately.",
      ],
      [
        "12 AWG copper",
        "Lower resistance runs",
        copperOhms[2] + " Ω per 1,000 ft",
        "Bare wire pair",
        "Confirm binding post clearance before buying a thick cable.",
      ],
    ],
  },
];
