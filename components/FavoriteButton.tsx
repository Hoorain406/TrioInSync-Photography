"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "./FavoritesProvider";

type FavoriteButtonProps = { photoId: string; className?: string };

export default function FavoriteButton({ photoId, className = "" }: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const active = favorites.includes(photoId);
  return <button className={`favorite-button ${active ? "is-favorite" : ""} ${className}`} onClick={(event) => { event.preventDefault(); event.stopPropagation(); toggleFavorite(photoId); }} aria-label={active ? "Remove from favourites" : "Add to favourites"} aria-pressed={active}>
    <Heart size={18} fill={active ? "currentColor" : "none"} />
  </button>;
}