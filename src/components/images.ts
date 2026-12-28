export type PhotoName = 'champ' | 'chips' | 'flash' | 'run'

export const photoUrl = (name: PhotoName) => `${import.meta.env.BASE_URL}images/${name}.jpg`
