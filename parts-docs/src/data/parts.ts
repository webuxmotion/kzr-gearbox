import { Part } from "@/types/part";

export const parts: Part[] = [
  {
    id: "1",
    name: "Fan Gear",
    filename: "fan_gear",
    description: "Integrated spur gear with cooling fan blades. Provides gear reduction while cooling the gearbox during operation.",
    category: "Gears",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/fan_gear/fan_gear_v0-0-1/fan_gear_v0-0-1.png",
          "/parts/fan_gear/fan_gear_v0-0-1/time-estimation-time.png",
          "/parts/fan_gear/fan_gear_v0-0-1/printing-time.jpg",
          "/parts/fan_gear/fan_gear_v0-0-1/weight.jpg",
        ],
        drawing: "/parts/fan_gear/fan_gear_v0-0-1/fan_gear_drawing_v0-0-1.pdf",
        files: {
          stl: "/parts/fan_gear/fan_gear_v0-0-1/fan_gear_v0-0-1.stl",
          gcode: "/parts/fan_gear/fan_gear_v0-0-1/fan_gear_v0-0-1.gcode",
          "3mf": "/parts/fan_gear/fan_gear_v0-0-1/fan_gear_v0-0-1.3mf",
        },
      },
    ],
  },
  {
    id: "2",
    name: "Gearbox Housing",
    filename: "gearbox_housing",
    description: "Main enclosure for the KZR gearbox. Features mounting tabs, ventilation slots, and KZR branding.",
    category: "Housing",
    versions: [
      {
        version: "v1",
        images: ["/images/parts/gearbox-housing.png"],
        files: {},
      },
    ],
  },
  {
    id: "3",
    name: "Motor Mount",
    filename: "motor_mount",
    description: "Mounting bracket for the brushless motor. Includes ventilation slots for heat dissipation.",
    category: "Mounting",
    versions: [
      {
        version: "v1",
        images: ["/images/parts/motor-mount.png"],
        files: {},
      },
    ],
  },
  {
    id: "4",
    name: "Output Shaft",
    filename: "output_shaft",
    description: "Main output shaft for wheel connection. Transfers torque from the gear train to the wheels.",
    category: "Shafts",
    versions: [
      {
        version: "v1",
        images: ["/images/parts/output-shaft.png"],
        files: {},
      },
    ],
  },
  {
    id: "5",
    name: "Spur Gear 48T",
    filename: "spur_gear_48t",
    description: "48-tooth spur gear for the main reduction stage. Module 1.0, 20° pressure angle.",
    category: "Gears",
    versions: [
      {
        version: "v1",
        images: ["/images/parts/spur-gear-48t.png"],
        files: {},
      },
    ],
  },
];
