import type { ManufacturingSection } from "@/types/manufacturing";

export const manufacturing: ManufacturingSection = {
  photoGroups: [
    {
      id: "overview",
      photos: [
        {
          src: "/media/manufacturing/photos/reception.jpg",
          captionKey: "overview1",
          width: 866,
          height: 484,
          objectPosition: "8% center",
        },
        {
          src: "/media/manufacturing/photos/overview-2.jpg",
          captionKey: "overview2",
        },
        {
          src: "/media/manufacturing/photos/overview-3.jpg",
          captionKey: "overview3",
        },
        {
          src: "/media/manufacturing/photos/overview-4.jpg",
          captionKey: "overview4",
        },
      ],
    },
    {
      id: "line",
      photos: [
        { src: "/media/manufacturing/photos/line-1.jpg", captionKey: "line1" },
        { src: "/media/manufacturing/photos/line-2.jpg", captionKey: "line2" },
        { src: "/media/manufacturing/photos/line-3.jpg", captionKey: "line3" },
        { src: "/media/manufacturing/photos/line-4.jpg", captionKey: "line4" },
      ],
    },
    {
      id: "pack",
      photos: [
        { src: "/media/manufacturing/photos/pack-1.jpg", captionKey: "pack1" },
        { src: "/media/manufacturing/photos/pack-2.jpg", captionKey: "pack2" },
        { src: "/media/manufacturing/photos/pack-3.jpg", captionKey: "pack3" },
        { src: "/media/manufacturing/photos/pack-4.jpg", captionKey: "pack4" },
      ],
    },
    {
      id: "warehouse",
      photos: [
        {
          src: "/media/manufacturing/photos/warehouse-1.jpg",
          captionKey: "warehouse1",
        },
        {
          src: "/media/manufacturing/photos/warehouse-2.jpg",
          captionKey: "warehouse2",
        },
        {
          src: "/media/manufacturing/photos/warehouse-3.jpg",
          captionKey: "warehouse3",
        },
        {
          src: "/media/manufacturing/photos/warehouse-4.jpg",
          captionKey: "warehouse4",
        },
      ],
    },
  ],
};
