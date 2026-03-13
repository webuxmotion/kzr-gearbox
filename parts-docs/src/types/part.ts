export interface PartVersion {
  version: string;
  images: string[];
  drawing?: string;
  files: {
    stl?: string;
    gcode?: string;
    "3mf"?: string;
  };
}

export interface Part {
  id: string;
  name: string;
  filename: string;
  description: string;
  category?: string;
  versions: PartVersion[];
}
