// ===== Scream Filmleri Veritabanı =====
const screamMovies = [
    {
        id: 1,
        title: "Scream",
        year: 1996,
        story: "Woodsboro kasabasında Ghostface isimli maskeli katil gençleri hedef alır.",
        killers: ["Billy Loomis", "Stu Macher"],
        cast: ["Neve Campbell", "Courteney Cox", "David Arquette", "Matthew Lillard", "Rose McGowan", "Jamie Kennedy"]
    },
    {
        id: 2,
        title: "Scream 2",
        year: 1997,
        story: "Üniversitede Ghostface cinayetleri tekrar başlar.",
        killers: ["Mickey Altieri", "Nancy Loomis / Debbie Salt"],
        cast: ["Neve Campbell", "Courteney Cox", "Jerry O’Connell", "Julie Benz", "Timothy Olyphant", "Laurie Metcalf"]
    },
    {
        id: 3,
        title: "Scream 3",
        year: 2000,
        story: "Hollywood'da film setinde cinayetler başlar.",
        killers: ["Roman Bridger"],
        cast: ["Neve Campbell", "Courteney Cox", "David Arquette", "Patrick Dempsey", "Scott Foley"]
    },
    {
        id: 4,
        title: "Scream 4",
        year: 2011,
        story: "Sidney yıllar sonra Woodsboro'ya döner.",
        killers: ["Jill Roberts", "Charlie Walker"],
        cast: ["Neve Campbell", "Courteney Cox", "David Arquette", "Emma Roberts", "Hayden Panettiere", "Rory Culkin"]
    },
    {
        id: 5,
        title: "Scream (2022)",
        year: 2022,
        story: "Yeni nesil Ghostface saldırıları başlar.",
        killers: ["Richie Kirsch", "Amber Freeman"],
        cast: ["Melissa Barrera", "Jenna Ortega", "Jack Quaid", "Mikey Madison"]
    },
    {
        id: 6,
        title: "Scream VI",
        year: 2023,
        story: "Hayatta kalanlar New York'ta Ghostface ile yüzleşir.",
        killers: ["Wayne Bailey", "Quinn Bailey", "Ethan Landry"],
        cast: ["Melissa Barrera", "Jenna Ortega", "Liana Liberato", "Devon Sawa"]
    },
    {
        id: 7,
        title: "Scream 7",
        year: "Upcoming",
        story: "Sidney ve ailesi yeni Ghostface saldırılarının hedefi olur.",
        killers: ["Jessica Bowden", "Marco / Marcos Davis", "Karl Allan Gibbs"],
        cast: ["Neve Campbell", "Courteney Cox", "Matthew Lillard", "Isabel May", "Joel McHale", "Anna Camp", "Ethan Embry"]
    }
];

// ===== Film Seçme Fonksiyonu =====
function showMovie(id) {
    const movie = screamMovies.find(m => m.id === id);
    if (!movie) return;

    document.getElementById("title").innerText = movie.title;
    document.getElementById("story").innerText = movie.story;
    document.getElementById("killer").innerText = movie.killers.join(", ");
    document.getElementById("cast").innerText = movie.cast.join(", ");
    document.getElementById("year").innerText = movie.year;
}

// ===== Smooth Scroll Fonksiyonu =====
function scrollToSection() {
    document.getElementById("movies").scrollIntoView({ behavior: "smooth" });
}