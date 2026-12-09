/* ==========================================================================
   GALLERY  -  shown when features.gallery is true (config.js).
   Photos are grouped into albums. Click a photo on the site to see it large.

   To add photos:
   1. Put the image files in  assets/img/gallery/events/
      (JPG, about 1600 px wide is plenty).
   2. Add one line per photo to an album below:
        { src: EV + "barc-2022-1.jpg", caption: "Poster session" },
   Captions are optional. Empty albums are not shown.
   ========================================================================== */

var EV = "assets/img/gallery/events/";
var GL = "assets/img/gallery/";

/* Albums are in chronological order, newest first.
   Captions and order follow the old Google Sites gallery. */
window.GALLERY = [
  {
    title: "China",
    date: "2025 &ndash; 2026",
    text: "Life in China since joining the Fujian Institute of Research on the Structure of Matter, Chinese Academy of Sciences.",
    photos: [
      { src: GL + "fuzhou-2025-10-hall-entrance.jpg", caption: "Traditional hall entrance, October 2025" },
      { src: GL + "fuzhou-2025-09-reception-guests.jpg", caption: "Reception, September 2025" },
      { src: GL + "fuzhou-2025-09-reception-01.jpg", caption: "Reception, September 2025" },
      { src: GL + "fuzhou-2025-09-reception-02.jpg", caption: "Reception, September 2025" },
      { src: GL + "fuzhou-2025-09-gushan-mountain.jpg", caption: "Gushan Mountain, September 2025" },
      { src: GL + "fuzhou-2025-09-institute-entrance.jpg", caption: "Institute entrance, September 2025" },
      { src: GL + "fuzhou-2025-09-stone-lion.jpg", caption: "With friends, September 2025" },
      { src: GL + "fuzhou-friends-01.jpg", caption: "With a friend" },
      { src: GL + "fuzhou-friends-02.jpg", caption: "With a friend" },
      { src: EV + "event-01.jpg", caption: "" },
      { src: GL + "china-2026-01.jpg", caption: "" },
      { src: GL + "china-2026-02.jpg", caption: "" },
      { src: GL + "china-2026-03.jpg", caption: "" },
      { src: GL + "china-2026-04.jpg", caption: "" },
      { src: GL + "china-2026-05.jpg", caption: "" },
      { src: GL + "china-2026-06.jpg", caption: "" },
      { src: GL + "china-2026-07.jpg", caption: "" },
      { src: GL + "china-2026-08.jpg", caption: "" },
      { src: GL + "china-2026-09.jpg", caption: "" },
      { src: GL + "china-2026-10.jpg", caption: "" }
    ]
  },
  {
    title: "Ahmedabad",
    date: "July 2024",
    text: "",
    photos: [
      { src: GL + "ahmedabad-2024-07-sail-bridge.jpg", caption: "" },
      { src: GL + "ahmedabad-2024-07-arch-bridge-01.jpg", caption: "" },
      { src: GL + "ahmedabad-2024-07-arch-bridge-02.jpg", caption: "" },
      { src: GL + "ahmedabad-2024-07-gandhi-ashram.jpg", caption: "" }
    ]
  },
  {
    title: "Convocation",
    date: "March 2024",
    text: "Convocation ceremony at Dr. Harisingh Gour Vishwavidyalaya, Sagar, celebrating the end of my PhD journey.",
    photos: [
      { src: EV + "event-11.jpg", caption: "" },
      { src: EV + "event-12.jpg", caption: "" },
      { src: EV + "event-13.jpg", caption: "" },
      { src: EV + "event-14.jpg", caption: "" },
      { src: EV + "event-15.jpg", caption: "" },
      { src: EV + "event-16.jpg", caption: "" },
      { src: GL + "convocation-stage-group.jpg", caption: "" },
      { src: GL + "convocation-turban.jpg", caption: "" }
    ]
  },
  {
    title: "PhD defence",
    date: "",
    text: "",
    photos: [
      { src: EV + "event-17.jpg", caption: "PhD defence day" },
      { src: EV + "event-18.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-03.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-04.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-05.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-06.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-07.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-08.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-09.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-10.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-11.jpg", caption: "PhD defence day" },
      { src: GL + "phd-defence-12.jpg", caption: "PhD defence day" }
    ]
  },
  {
    title: "Thesis submission and pre-submission seminar",
    date: "",
    text: "",
    photos: [
      { src: EV + "event-19.jpg", caption: "Thesis submission" },
      { src: EV + "event-20.jpg", caption: "Thesis submission" },
      { src: EV + "event-21.jpg", caption: "Thesis submission" },
      { src: GL + "pre-submission-seminar.jpg", caption: "Pre-submission seminar, March 2023" }
    ]
  },
  {
    title: "National Seminar, Sagar",
    date: "March 2023",
    text: "National Seminar on &ldquo;Recent Advances in Chemical Sciences&rdquo;, Department of Chemistry, Dr. Harisingh Gour Vishwavidyalaya, Sagar.",
    photos: [
      { src: EV + "event-04.jpg", caption: "National Seminar on Recent Advances in Chemical Sciences" },
      { src: EV + "event-02.jpg", caption: "Poster session" },
      { src: EV + "event-03.jpg", caption: "" },
      { src: GL + "conference-group-outdoors.jpg", caption: "Conference group photo" }
    ]
  },
  {
    title: "Teaching and institutional meeting",
    date: "2021 &ndash; 2023",
    text: "",
    photos: [
      { src: EV + "event-22.jpg", caption: "Teaching" },
      { src: GL + "seminar-group.jpg", caption: "Seminar group photo" },
      { src: GL + "national-science-day.jpg", caption: "National Science Day" },
      { src: GL + "teaching-institutional-meeting.jpg", caption: "Institutional meeting" }
    ]
  },
  {
    title: "Molecular Tailoring Approach workshop, Pune",
    date: "May 2022",
    text: "Hands-on workshop on the Molecular Tailoring Approach, Savitribai Phule Pune University.",
    photos: [
      { src: EV + "event-05.jpg", caption: "With Prof. S. R. Gadre during the MTA workshop" },
      { src: EV + "event-06.jpg", caption: "With Prof. S. R. Gadre during the MTA workshop" },
      { src: EV + "event-07.jpg", caption: "At IISER Pune during the MTA workshop" },
      { src: EV + "event-08.jpg", caption: "At IISER Pune during the MTA workshop" }
    ]
  },
  {
    title: "MMD Group",
    date: "",
    text: "With my PhD group, the MMD Group of Dr. Milind M. Deshmukh.",
    photos: [
      { src: EV + "event-26.jpg", caption: "Dr. Manoj Nimbalkar&rsquo;s visit to our lab, April 2022" },
      { src: EV + "event-27.jpg", caption: "A memorable first MMD Group lunch at Mayur Vihar" },
      { src: EV + "event-23.jpg", caption: "Group photo" },
      { src: EV + "event-24.jpg", caption: "Group photo" },
      { src: EV + "event-25.jpg", caption: "Group photo" },
      { src: EV + "event-28.jpg", caption: "" },
      { src: GL + "mmd-lab-lunch.jpg", caption: "Lab lunch" },
      { src: GL + "travel-mini-khajuraho-temple.jpg", caption: "Khajuraho temple" }
    ]
  },
  {
    title: "Conferences, friends and book fairs",
    date: "",
    text: "",
    photos: [
      { src: EV + "event-10.jpg", caption: "With Prof. Deepak Chopra, Kausikh and Yogesh during the conference" },
      { src: EV + "event-09.jpg", caption: "Exploring knowledge and ideas at the book fair with friends" },
      { src: GL + "sagar-2021-09-evening.jpg", caption: "Evening with friends, September 2021" },
      { src: GL + "friends-2021-10-gate.jpg", caption: "With friends, October 2021" }
    ]
  },
  {
    title: "Sagar",
    date: "2021",
    text: "Dr. Harisingh Gour Vishwavidyalaya, Sagar.",
    photos: [
      { src: GL + "sagar-2021-03-garden-pergola.jpg", caption: "Botanical garden, March 2021" },
      { src: GL + "sagar-2021-03-garden-hedge.jpg", caption: "Botanical garden, March 2021" },
      { src: GL + "sagar-2021-03-banyan-trees.jpg", caption: "Botanical garden, March 2021" },
      { src: GL + "sagar-2021-03-cycad-garden.jpg", caption: "Botanical garden, March 2021" }
    ]
  },
  {
    title: "Travels in India",
    date: "",
    text: "",
    photos: [
      { src: GL + "travel-dwarka-sea.jpg", caption: "Dwarka" },
      { src: GL + "travel-rock-cut-caves-mumbai.jpg", caption: "Rock-cut caves, Mumbai" },
      { src: GL + "travel-gateway-of-india-mumbai.jpg", caption: "Gateway of India, Mumbai" },
      { src: GL + "travel-beach.jpg", caption: "At the beach" }
    ]
  }
];
