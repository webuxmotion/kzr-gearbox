import { Part } from "@/types/part";

export const parts: Part[] = [
  {
    id: "1",
    name: "Fan Gear",
    filename: "fan_gear.SLDPRT",
    description: "Integrated spur gear with cooling fan blades. Provides gear reduction while cooling the gearbox during operation.",
    image: "/images/parts/fan_gear.png",
    drawing: "/drawings/parts/fan_gear_drawing.pdf",
    category: "Gears",
  },
  {
    id: "2",
    name: "Gearbox Housing",
    filename: "gearbox_housing.SLDPRT",
    description: "Main enclosure for the KZR gearbox. Features mounting tabs, ventilation slots, and KZR branding.",
    image: "/images/parts/gearbox-housing.png",
    category: "Housing",
  },
  {
    id: "3",
    name: "Motor Mount",
    filename: "motor_mount.SLDPRT",
    description: "Mounting bracket for the brushless motor. Includes ventilation slots for heat dissipation.",
    image: "/images/parts/motor-mount.png",
    category: "Mounting",
  },
  {
    id: "4",
    name: "Output Shaft",
    filename: "output_shaft.SLDPRT",
    description: "Main output shaft for wheel connection. Transfers torque from the gear train to the wheels.",
    image: "/images/parts/output-shaft.png",
    category: "Shafts",
  },
  {
    id: "5",
    name: "Spur Gear 48T",
    filename: "spur_gear_48t.SLDPRT",
    description: "48-tooth spur gear for the main reduction stage. Module 1.0, 20° pressure angle.",
    image: "/images/parts/spur-gear-48t.png",
    category: "Gears",
  },
];
