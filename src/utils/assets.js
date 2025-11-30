// Dynamically import all images from specific directories
const platingImages = import.meta.glob('../assets/images/plating/*.{png,jpg,jpeg,svg}', { eager: true });
const transporterImages = import.meta.glob('../assets/images/transporters/*.{png,jpg,jpeg,svg}', { eager: true });
const panelImages = import.meta.glob('../assets/images/panels/*.{png,jpg,jpeg,svg}', { eager: true });
const transporterVideos = import.meta.glob('../assets/videos/*.mp4', { eager: true });

// Helper to convert glob object to array of URLs
const getValues = (globObj) => Object.values(globObj).map(module => module.default);

export const assets = {
    plating: getValues(platingImages),
    transporters: getValues(transporterImages),
    panels: getValues(panelImages),
    videos: getValues(transporterVideos)
};

export const getAllImages = () => {
    return [
        ...assets.plating,
        ...assets.transporters,
        ...assets.panels
    ];
};
