export type PhotoGroupId = "overview" | "line" | "pack" | "warehouse";

export type WorkshopPhoto = {
  src: string;
  captionKey: string;
};

export type PhotoGroup = {
  id: PhotoGroupId;
  photos: WorkshopPhoto[];
};

export type ManufacturingSection = {
  photoGroups: PhotoGroup[];
};
