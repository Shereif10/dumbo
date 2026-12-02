import { asset } from "@/lib/asset";

/**
 * Illustrative photography (Pexels licence: free for commercial use, no
 * attribution required). Replace with the nursery's own photos after the shoot.
 * Source: https://www.pexels.com/photo/<pexelsId>/
 */
export const photos = {
  heroBlocks: { src: asset("/photos/hero-blocks.jpg"), width: 1600, height: 2400, pexelsId: 3661350 },
  discoverWooden: { src: asset("/photos/discover-wooden.jpg"), width: 1600, height: 2400, pexelsId: 7269700 },
  programBaby: { src: asset("/photos/program-baby.jpg"), width: 1600, height: 1067, pexelsId: 31137011 },
  programToddler: { src: asset("/photos/program-toddler.jpg"), width: 1600, height: 2400, pexelsId: 3661450 },
  programPreschool: { src: asset("/photos/program-preschool.jpg"), width: 1600, height: 1068, pexelsId: 8422141 },
  activityArt: { src: asset("/photos/activity-art.jpg"), width: 1600, height: 1067, pexelsId: 30594011 },
  activityStory: { src: asset("/photos/activity-reading.jpg"), width: 1600, height: 1067, pexelsId: 6343169 },
  activityClay: { src: asset("/photos/activity-clay-group.jpg"), width: 1600, height: 1068, pexelsId: 8422148 },
  firstDaysBackpack: { src: asset("/photos/first-days-backpack.jpg"), width: 1600, height: 1200, pexelsId: 34006984 },
  teamCircle: { src: asset("/photos/team-teacher.jpg"), width: 1600, height: 1067, pexelsId: 6937753 },
  learningAlphabet: { src: asset("/photos/learning-blocks.jpg"), width: 1600, height: 1067, pexelsId: 12940817 },
  learningMontessori: { src: asset("/photos/learning-montessori.jpg"), width: 1600, height: 2400, pexelsId: 7269671 },
} as const;

export type PhotoKey = keyof typeof photos;

/** CSS object-position for photos whose subject is off-centre (used when cropped to circles/arches). */
export const photoPosition: Partial<Record<PhotoKey, string>> = {
  teamCircle: "30% 50%",
};
