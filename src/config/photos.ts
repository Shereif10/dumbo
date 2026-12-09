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
  activityStory: { src: asset("/photos/activity-story-2.jpg"), width: 1600, height: 1068, pexelsId: 8466786 },
  activityClay: { src: asset("/photos/activity-clay-2.jpg"), width: 1600, height: 1068, pexelsId: 8422178 },
  firstDaysBackpack: { src: asset("/photos/first-days-backpack.jpg"), width: 1600, height: 1200, pexelsId: 34006984 },
  teamCircle: { src: asset("/photos/team-circle-2.jpg"), width: 1600, height: 1067, pexelsId: 8501540 },
  learningAlphabet: { src: asset("/photos/learning-alphabet-2.jpg"), width: 1600, height: 1067, pexelsId: 3662805 },
  facilityBaby: { src: asset("/photos/facility-baby.jpg"), width: 1600, height: 1067, pexelsId: 4713247 },
  facilityMontessori: { src: asset("/photos/facility-montessori.jpg"), width: 1600, height: 1068, pexelsId: 8535158 },
  facilityPlay: { src: asset("/photos/facility-play.jpg"), width: 1600, height: 1200, pexelsId: 31735113 },
  facilityArt: { src: asset("/photos/facility-art.jpg"), width: 1600, height: 2397, pexelsId: 8535625 },
  facilityDining: { src: asset("/photos/facility-dining.jpg"), width: 1600, height: 2397, pexelsId: 8535620 },
  facilityClinic: { src: asset("/photos/facility-clinic.jpg"), width: 1600, height: 1067, pexelsId: 5149759 },
  facilityBathrooms: { src: asset("/photos/facility-bathrooms-2.jpg"), width: 1600, height: 1067, pexelsId: 3867622 },
  facilityReception: { src: asset("/photos/facility-reception.jpg"), width: 1600, height: 1067, pexelsId: 6899529 },
  learningMontessori: { src: asset("/photos/learning-montessori.jpg"), width: 1600, height: 2400, pexelsId: 7269671 },
} as const;

export type PhotoKey = keyof typeof photos;
