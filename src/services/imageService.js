const TMDB_IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

const imageService = {
  getImageUrl(path, size = 'original') {
    if (!path) {
      return '';
    }

    return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
  },

  getPosterUrl(path) {
    return this.getImageUrl(path, 'w500');
  },

  getBackdropUrl(path) {
    return this.getImageUrl(path, 'original');
  },
};

export default imageService;
