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
    name: "Compound Gear 46T-18T",
    filename: "compound_gear_46t_18t",
    description: "Compound gear with 46-tooth outer gear and 18-tooth inner pinion. Provides intermediate gear reduction in the gear train.",
    category: "Gears",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/compound_gear_46t_18t_v0-0-1.png",
          "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/estimated-time_v0-0-1.png",
          "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/printing-time_v0-0-1.jpg",
          "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/weight_v0-0-1.jpg",
        ],
        drawing: "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/compound_gear_46t_18t_v0-0-1.pdf",
        files: {
          stl: "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/compound_gear_46t_18t_v0-0-1.stl",
          gcode: "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/compound_gear_46t_18t_v0-0-1.gcode",
          "3mf": "/parts/compound_gear_46t_18t/compound_gear_46t_18t_v0-0-1/compound_gear_46t_18t_v0-0-1.3mf",
        },
      },
    ],
  },
  {
    id: "3",
    name: "Compound Gear 46T-22T",
    filename: "compound_gear_46t_22t",
    description: "Compound gear with 46-tooth outer gear and 22-tooth inner pinion. Provides intermediate gear reduction in the gear train.",
    category: "Gears",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/compound_gear_46t_22t/compound_gear_46t_22t_v0-0-1/compound_gear_46t_22t_v0-0-1.png",
          "/parts/compound_gear_46t_22t/compound_gear_46t_22t_v0-0-1/estimated-time_v0-0-1.png",
        ],
        drawing: "/parts/compound_gear_46t_22t/compound_gear_46t_22t_v0-0-1/compound_gear_46t_22t_v0-0-1.pdf",
        files: {
          stl: "/parts/compound_gear_46t_22t/compound_gear_46t_22t_v0-0-1/compound_gear_46t_22t_v0-0-1.stl",
          gcode: "/parts/compound_gear_46t_22t/compound_gear_46t_22t_v0-0-1/compound_gear_46t_22t_v0-0-1.gcode",
          "3mf": "/parts/compound_gear_46t_22t/compound_gear_46t_22t_v0-0-1/compound_gear_46t_22t_v0-0-1.3mf",
        },
      },
    ],
  },
  {
    id: "4",
    name: "Bearing Press Tool 696RS",
    filename: "bearing_press_tool_696rs",
    description: "Press tool for installing 696RS bearings (6x15x5mm) into gear bores. Ensures proper alignment and seating.",
    category: "Tools",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/bearing_press_tool_696rs/bearing_press_tool_696rs_v0-0-1/bearing_press_tool_696rs_v0-0-1.png",
        ],
        drawing: "/parts/bearing_press_tool_696rs/bearing_press_tool_696rs_v0-0-1/bearing_press_tool_696rs_v0-0-1.pdf",
        files: {},
      },
    ],
  },
  {
    id: "5",
    name: "Wheel Gear",
    filename: "wheel_gear",
    description: "Final drive output gear mounted on the wheel axle. Last stage of the gear train.",
    category: "Gears",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/wheel_gear/wheel_gear_v0-0-1/wheel_gear_v0-0-1.png",
          "/parts/wheel_gear/wheel_gear_v0-0-1/estimated-time.png",
        ],
        drawing: "/parts/wheel_gear/wheel_gear_v0-0-1/wheel_gear_v0-0-1.pdf",
        files: {
          stl: "/parts/wheel_gear/wheel_gear_v0-0-1/wheel_gear_v0-0-1.stl",
          gcode: "/parts/wheel_gear/wheel_gear_v0-0-1/wheel_gear_v0-0-1.gcode",
          "3mf": "/parts/wheel_gear/wheel_gear_v0-0-1/wheel_gear_v0-0-1.3mf",
        },
      },
    ],
  },
  {
    id: "6",
    name: "Fan Mating Gear",
    filename: "fan_mating_gear",
    description: "Gear that meshes with the fan gear (15T). Provides gear reduction in the gear train.",
    category: "Gears",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/fan_mating_gear/fan_mating_gear_v0-0-1/fan_mating_gear_v0-0-1.png",
          "/parts/fan_mating_gear/fan_mating_gear_v0-0-1/estimation-time.png",
        ],
        drawing: "/parts/fan_mating_gear/fan_mating_gear_v0-0-1/fan_mating_gear_v0-0-1.pdf",
        files: {
          stl: "/parts/fan_mating_gear/fan_mating_gear_v0-0-1/fan_mating_gear_v0-0-1.stl",
          gcode: "/parts/fan_mating_gear/fan_mating_gear_v0-0-1/fan_mating_gear_v0-0-1.gcode",
          "3mf": "/parts/fan_mating_gear/fan_mating_gear_v0-0-1/fan_mating_gear_v0-0-1.3mf",
        },
      },
    ],
  },
  {
    id: "7",
    name: "Bearing Housing 6001RS",
    filename: "bearing_housing_6001rs",
    description: "Housing shell for 6001RS bearing (12x28x8mm). Mounts the bearing in the gearbox assembly.",
    category: "Tools",
    versions: [
      {
        version: "v0.0.1",
        images: [
          "/parts/bearing_housing_6001rs/bearing_housing_6001rs_v0-0-1/bearing_housing_6001rs_v0-0-1.png",
        ],
        drawing: "/parts/bearing_housing_6001rs/bearing_housing_6001rs_v0-0-1/bearing_housing_6001rs_v0-0-1.pdf",
        files: {},
      },
    ],
  },
];
