import React, { useState, useMemo, useEffect } from 'react';
import { Calendar, MapPin, Search, Globe, Filter, PartyPopper, Sun, CloudRain, Snowflake, Leaf, Map, ShoppingBag, Heart, Trophy, Building2, Music, Palette, Smile, Flag, Moon, Copy, Check, Info, ChevronLeft, ChevronRight, BookOpen, Microscope, Lightbulb, Camera, CalendarClock, CalendarDays, Tag, ChevronDown, ChevronUp, Loader2, Pin, Flame, Image as ImageIcon } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, setDoc, deleteDoc, collection, onSnapshot } from 'firebase/firestore';

const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

const getCurrentYear = () => new Date().getFullYear();

// --- DATABASE ACARA MASIF ---
const generateEvents = (year) => {
  let idCounter = 1;
  const e = (m, d, n, c, t, desc) => ({
    id: idCounter++,
    month: m,
    date: d.includes(',') || d.length > 6 ? d : `${d}, ${year}`,
    name: n,
    country: c,
    type: t,
    desc: desc
  });

  return [
    // --- JANUARI ---
    e(0, "Jan 1", "New Year's Day", "Global", "International", "Awal tahun baru Masehi."),
    e(0, "Jan 1", "Global Family Day", "Global", "Lifestyle", "Hari perdamaian dan berbagi."),
    e(0, "Jan 1", "Copyright Law Day", "USA", "National", "Public domain celebration."),
    e(0, "Jan 1", "Independence Day", "Haiti", "National", "Kemerdekaan Haiti."),
    e(0, "Jan 1", "Independence Day", "Sudan", "National", "Kemerdekaan Sudan."),
    e(0, "Jan 1", "Founding Day", "Taiwan", "National", "Pendirian Republik."),
    e(0, "Jan 1", "Liberation Day", "Cuba", "National", "Hari Revolusi."),
    e(0, "Jan 1", "Polar Bear Plunge", "Canada/USA", "Lifestyle", "Berenang di air dingin."),
    e(0, "Jan 1", "Bloody Mary Day", "Global", "Lifestyle", "Minuman obat hangover."),
    e(0, "Jan 1", "Public Domain Day", "Global", "International", "Hak cipta berakhir."),
    e(0, "Jan 1", "Peace Day", "Global", "International", "Hari Perdamaian Sedunia Katolik."),
    e(0, "Jan 2", "World Introvert Day", "Global", "Lifestyle", "Merayakan ketenangan."),
    e(0, "Jan 2", "Science Fiction Day", "Global", "Arts", "Ultah Isaac Asimov."),
    e(0, "Jan 2", "Buffet Day", "USA", "Lifestyle", "Makan sepuasnya."),
    e(0, "Jan 2", "Cream Puff Day", "USA", "Lifestyle", "Kue sus."),
    e(0, "Jan 2", "Personal Trainer Day", "Global", "Lifestyle", "Kebugaran."),
    e(0, "Jan 2", "Motivation and Inspiration Day", "USA", "Lifestyle", "Hari motivasi diri."),
    e(0, "Jan 3", "J.R.R. Tolkien Day", "Global", "Arts", "Toast untuk profesor."),
    e(0, "Jan 3", "Mind-Body Wellness", "Global", "Lifestyle", "Kesehatan holistik."),
    e(0, "Jan 3", "Straw Day", "Global", "Lifestyle", "Minum dengan sedotan."),
    e(0, "Jan 3", "Festival of Sleep", "Global", "Lifestyle", "Hari istirahat total."),
    e(0, "Jan 4", "World Braille Day", "International", "International", "Kesadaran Braille (PBB)."),
    e(0, "Jan 4", "Spaghetti Day", "USA", "Lifestyle", "Makan pasta."),
    e(0, "Jan 4", "Trivia Day", "USA", "Lifestyle", "Fakta unik."),
    e(0, "Jan 4", "Independence Day", "Myanmar", "National", "Kemerdekaan."),
    e(0, "Jan 4", "Hypnotism Day", "Global", "Lifestyle", "Eksplorasi hipnotis."),
    e(0, "Jan 5", "Harbin Ice Festival", "China", "Regional", "Festival es terbesar."),
    e(0, "Jan 5", "National Bird Day", "USA", "Seasonal", "Konservasi burung."),
    e(0, "Jan 5", "Whipped Cream Day", "USA", "Lifestyle", "Toping manis."),
    e(0, "Jan 5", "Screenwriters Day", "Global", "Arts", "Penulis naskah."),
    e(0, "Jan 6", "Epiphany", "Christian", "Religious", "Hari Tiga Raja."),
    e(0, "Jan 6", "Bean Day", "Global", "Lifestyle", "Kacang-kacangan."),
    e(0, "Jan 6", "Technology Day", "Global", "International", "Inovasi."),
    e(0, "Jan 6", "Cuddle Up Day", "Global", "Lifestyle", "Hari berpelukan."),
    e(0, "Jan 6", "Shortbread Day", "Global", "Lifestyle", "Kue mentega."),
    e(0, "Jan 6", "Three Kings Day", "Global", "Religious", "Perayaan tradisi religius."),
    e(0, "Jan 7", "Orthodox Christmas", "Russia", "Religious", "Natal Ortodoks."),
    e(0, "Jan 7", "Tempura Day", "Japan/Global", "Lifestyle", "Gorengan Jepang."),
    e(0, "Jan 7", "Bobblehead Day", "Global", "Lifestyle", "Mainan kepala goyang."),
    e(0, "Jan 7", "Victory Day", "Cambodia", "National", "Hari kemenangan."),
    e(0, "Jan 7", "Programmers Day", "Global", "Technology", "Apresiasi pengembang."),
    e(0, "Jan 8", "Earth's Rotation Day", "Global", "International", "Pendulum Foucault."),
    e(0, "Jan 8", "Bubble Bath Day", "Global", "Lifestyle", "Relaksasi mandi busa."),
    e(0, "Jan 8", "Typing Day", "Global", "Lifestyle", "Kompetisi mengetik."),
    e(0, "Jan 8", "Joygerm Day", "Global", "Lifestyle", "Menyebar kebahagiaan."),
    e(0, "Jan 9", "Static Electricity Day", "Global", "International", "Sains listrik statis."),
    e(0, "Jan 9", "Apricot Day", "USA", "Lifestyle", "Buah aprikot."),
    e(0, "Jan 9", "Balloon Ascension Day", "USA", "History", "Penerbangan balon udara."),
    e(0, "Jan 10", "World Hindi Day", "India", "Cultural", "Bahasa Hindi."),
    e(0, "Jan 10", "Houseplant Day", "Global", "Lifestyle", "Tanaman hias."),
    e(0, "Jan 10", "Bittersweet Chocolate", "Global", "Lifestyle", "Cokelat pahit."),
    e(0, "Jan 10", "Cut Your Energy Costs", "Global", "Lifestyle", "Hemat energi."),
    e(0, "Jan 10", "Peculiar People Day", "Global", "Lifestyle", "Rayakan keunikan diri."),
    e(0, "Jan 11", "Human Trafficking Awareness", "USA", "National", "Hak asasi manusia."),
    e(0, "Jan 11", "Morse Code Day", "Global", "Lifestyle", "Komunikasi sandi."),
    e(0, "Jan 11", "Milk Day", "USA", "Lifestyle", "Hari susu."),
    e(0, "Jan 11", "Learn Your Name in Morse", "Global", "Lifestyle", "Edukasi sandi."),
    e(0, "Jan 11", "Step in a Puddle and Splash Day", "Global", "Lifestyle", "Kegembiraan sederhana."),
    e(0, "Jan 12", "National Youth Day", "India", "National", "Swami Vivekananda."),
    e(0, "Jan 12", "Kiss A Ginger Day", "Global", "Lifestyle", "Apresiasi rambut merah."),
    e(0, "Jan 12", "Marzipan Day", "Global", "Lifestyle", "Kue almond."),
    e(0, "Jan 12", "Pharmacist Day", "Global", "International", "Apresiasi apoteker."),
    e(0, "Jan 13", "Lohri", "India", "Cultural", "Festival panen Punjab."),
    e(0, "Jan 13", "Rubber Ducky Day", "Global", "Lifestyle", "Mainan mandi."),
    e(0, "Jan 13", "Sticker Day", "Global", "Lifestyle", "Koleksi stiker."),
    e(0, "Jan 13", "Make Your Dream Come True", "Global", "Lifestyle", "Motivasi."),
    e(0, "Jan 14", "Intl Kite Day", "India", "Cultural", "Makar Sankranti."),
    e(0, "Jan 14", "Dress Up Your Pet", "USA", "Lifestyle", "Kostum hewan."),
    e(0, "Jan 14", "Logic Day", "International", "International", "UNESCO."),
    e(0, "Jan 14", "Organize Your Home", "Global", "Lifestyle", "Beres-beres."),
    e(0, "Jan 15", "Army Day", "India", "National", "Parade militer."),
    e(0, "Jan 15", "Hat Day", "Global", "Lifestyle", "Fashion topi."),
    e(0, "Jan 15", "Bagel Day", "USA", "Lifestyle", "Roti bagel."),
    e(0, "Jan 15", "Strawberry Ice Cream", "Global", "Lifestyle", "Es krim."),
    e(0, "Jan 15", "Wikipedia Day", "Global", "International", "Perayaan ensiklopedia."),
    e(0, "Jan 16", "Religious Freedom Day", "USA", "National", "Kebebasan beragama."),
    e(0, "Jan 16", "Spicy Food Day", "Global", "Lifestyle", "Makanan pedas."),
    e(0, "Jan 16", "Nothing Day", "Global", "Lifestyle", "Hari santai total."),
    e(0, "Jan 16", "Fig Newton Day", "USA", "Lifestyle", "Kue ara."),
    e(0, "Jan 17", "Kid Inventors' Day", "Global", "International", "Ultah Ben Franklin."),
    e(0, "Jan 17", "Cable Car Day", "USA", "History", "Transportasi."),
    e(0, "Jan 17", "Mentors Day", "Global", "Lifestyle", "Pembimbing."),
    e(0, "Jan 17", "Ditch New Year's Resolutions Day", "USA", "Lifestyle", "Evaluasi resolusi."),
    e(0, "Jan 18", "Winnie the Pooh Day", "Global", "Arts", "Ultah A.A. Milne."),
    e(0, "Jan 18", "Thesaurus Day", "Global", "Arts", "Kosa kata."),
    e(0, "Jan 18", "Peking Duck Day", "Global", "Lifestyle", "Bebek peking."),
    e(0, "Jan 19", "Martin Luther King Jr. Day", "USA", "National", "Hari Hak Sipil."),
    e(0, "Jan 19", "Popcorn Day", "USA", "Lifestyle", "Camilan film."),
    e(0, "Jan 19", "Tin Can Day", "USA", "History", "Penemuan kaleng."),
    e(0, "Jan 19", "Snow World Day", "Global", "Seasonal", "Salju."),
    e(0, "Jan 20", "Penguin Awareness", "International", "International", "Konservasi pinguin."),
    e(0, "Jan 20", "Cheese Lover's Day", "Global", "Lifestyle", "Pecinta keju."),
    e(0, "Jan 20", "Camcorder Day", "Global", "International", "Teknologi video."),
    e(0, "Jan 20", "DJ Day", "Global", "Music", "Disc Jockey."),
    e(0, "Jan 20", "Buttercrunch Day", "USA", "Lifestyle", "Permen karamel."),
    e(0, "Jan 21", "Hugging Day", "Global", "Lifestyle", "Kebaikan."),
    e(0, "Jan 21", "Sweatpants Day", "Global", "Lifestyle", "Kenyamanan."),
    e(0, "Jan 21", "Squirrel Appreciation", "Global", "Lifestyle", "Hewan pengerat."),
    e(0, "Jan 21", "Granola Bar Day", "Global", "Lifestyle", "Camilan sehat."),
    e(0, "Jan 22", "Hot Sauce Day", "Global", "Lifestyle", "Saus pedas."),
    e(0, "Jan 22", "Community Manager Day", "Global", "Organization", "Profesi."),
    e(0, "Jan 22", "Celebration of Life", "Global", "Lifestyle", "Keluarga."),
    e(0, "Jan 22", "Answer Your Cat's Question Day", "Global", "Lifestyle", "Komunikasi unik."),
    e(0, "Jan 23", "Netaji Jayanti", "India", "National", "Parakram Diwas."),
    e(0, "Jan 23", "Pie Day", "USA", "Lifestyle", "Membuat pai."),
    e(0, "Jan 23", "Handwriting Day", "Global", "Arts", "Menulis tangan."),
    e(0, "Jan 23", "Measure Your Feet", "Global", "Lifestyle", "Unik."),
    e(0, "Jan 24", "Intl Education Day", "International", "International", "PBB."),
    e(0, "Jan 24", "Peanut Butter Day", "USA", "Lifestyle", "Selai kacang."),
    e(0, "Jan 24", "Compliment Day", "Global", "Lifestyle", "Pujian."),
    e(0, "Jan 24", "Beer Can Day", "USA", "Lifestyle", "Kemasan bir."),
    e(0, "Jan 25", "Burns Night", "Scotland", "Cultural", "Puisi Robert Burns."),
    e(0, "Jan 25", "Opposite Day", "Global", "Lifestyle", "Kebalikan."),
    e(0, "Jan 25", "Tourism Day", "India", "National", "Pariwisata."),
    e(0, "Jan 25", "Irish Coffee Day", "Global", "Lifestyle", "Minuman kopi."),
    e(0, "Jan 26", "Australia Day", "Australia", "National", "Hari nasional."),
    e(0, "Jan 26", "Republic Day", "India", "National", "Konstitusi."),
    e(0, "Jan 26", "Customs Day", "International", "Organization", "Bea cukai."),
    e(0, "Jan 26", "Spouse's Day", "USA", "Lifestyle", "Pasangan."),
    e(0, "Jan 27", "Holocaust Remembrance", "International", "International", "PBB."),
    e(0, "Jan 27", "Chocolate Cake Day", "Global", "Lifestyle", "Kue cokelat."),
    e(0, "Jan 27", "Geographic Day", "Global", "International", "Ilmu bumi."),
    e(0, "Jan 28", "Data Privacy Day", "International", "International", "Keamanan data."),
    e(0, "Jan 28", "Lego Day", "Global", "Lifestyle", "Mainan."),
    e(0, "Jan 28", "Kazoo Day", "USA", "Music", "Instrumen musik."),
    e(0, "Jan 28", "Blueberry Pancake", "Global", "Lifestyle", "Sarapan."),
    e(0, "Jan 29", "Puzzle Day", "Global", "Lifestyle", "Teka-teki."),
    e(0, "Jan 29", "Corn Chip Day", "USA", "Lifestyle", "Keripik jagung."),
    e(0, "Jan 29", "Curmudgeon Day", "Global", "Lifestyle", "Hari penggerutu."),
    e(0, "Jan 30", "Croissant Day", "Global", "Lifestyle", "Roti sabit."),
    e(0, "Jan 30", "Martyrs' Day", "India", "National", "Kematian Gandhi."),
    e(0, "Jan 30", "Draw a Dinosaur", "Global", "Arts", "Menggambar."),
    e(0, "Jan 31", "Zebra Day", "International", "International", "Alam liar."),
    e(0, "Jan 31", "Backwards Day", "Global", "Lifestyle", "Terbalik."),
    e(0, "Jan 31", "Hot Chocolate Day", "Global", "Lifestyle", "Minuman hangat."),
    e(0, "Jan 31", "Scotch Tape Day", "USA", "Lifestyle", "Penemuan."),
    e(0, "Jan 31", "Inspire Your Heart with Art Day", "Global", "Arts", "Apresiasi seni."),

    // --- FEBRUARI ---
    e(1, "Feb 1", "World Hijab Day", "International", "Cultural", "Kesadaran hijab."),
    e(1, "Feb 1", "Dark Chocolate Day", "Global", "Lifestyle", "Cokelat hitam."),
    e(1, "Feb 1", "Freedom Day", "USA", "National", "Abolisi perbudakan."),
    e(1, "Feb 1", "Serpent Day", "Global", "International", "Ular."),
    e(1, "Feb 1", "Change Your Password Day", "Global", "Technology", "Keamanan siber."),
    e(1, "Feb 2", "Groundhog Day", "USA", "Cultural", "Ramalan cuaca."),
    e(1, "Feb 2", "World Wetlands Day", "International", "International", "Lahan basah."),
    e(1, "Feb 2", "Tater Tot Day", "USA", "Lifestyle", "Kentang goreng."),
    e(1, "Feb 2", "Ukulele Day", "Global", "Music", "Alat musik."),
    e(1, "Feb 3", "Setsubun", "Japan", "Cultural", "Lempar kacang."),
    e(1, "Feb 3", "Carrot Cake Day", "Global", "Lifestyle", "Kue wortel."),
    e(1, "Feb 3", "Golden Retriever Day", "USA", "Lifestyle", "Anjing."),
    e(1, "Feb 3", "Women Physicians Day", "Global", "International", "Dokter wanita."),
    e(1, "Feb 4", "World Cancer Day", "International", "International", "Kesehatan."),
    e(1, "Feb 4", "Sri Lanka Day", "Sri Lanka", "National", "Kemerdekaan."),
    e(1, "Feb 4", "Homemade Soup Day", "Global", "Lifestyle", "Sup rumahan."),
    e(1, "Feb 4", "Facebook Day", "Global", "International", "Media sosial."),
    e(1, "Feb 5", "World Nutella Day", "Global", "Lifestyle", "Selai cokelat."),
    e(1, "Feb 5", "Weatherperson's Day", "USA", "Professional", "Meteorologi."),
    e(1, "Feb 5", "Adelaide Festival", "Australia", "Cultural", "Seni budaya."),
    e(1, "Feb 6", "Winter Olympics Starts", "Italy", "Sports", "Olimpiade Milan-Cortina d'Ampezzo."),
    e(1, "Feb 6", "Waitangi Day", "New Zealand", "National", "Perjanjian."),
    e(1, "Feb 6", "Frozen Yogurt Day", "Global", "Lifestyle", "Yoghurt beku."),
    e(1, "Feb 6", "Chopsticks Day", "Asia", "Cultural", "Sumpit."),
    e(1, "Feb 7", "Periodic Table Day", "Global", "International", "Kimia."),
    e(1, "Feb 7", "Rose Day", "Global", "Lifestyle", "Minggu Valentine."),
    e(1, "Feb 7", "Send a Card to a Friend Day", "Global", "Lifestyle", "Persahabatan."),
    e(1, "Feb 8", "Super Bowl LX", "USA", "Sports", "Final NFL."),
    e(1, "Feb 8", "Opera Day", "Global", "Arts", "Musik klasik."),
    e(1, "Feb 8", "Kite Flying Day", "Global", "Lifestyle", "Layang-layang."),
    e(1, "Feb 8", "Boy Scouts Day", "USA", "Organization", "Pramuka."),
    e(1, "Feb 9", "Pizza Day", "Global", "Lifestyle", "Makan pizza."),
    e(1, "Feb 9", "Toothache Day", "Global", "Lifestyle", "Sakit gigi."),
    e(1, "Feb 9", "Read in the Bathtub Day", "Global", "Lifestyle", "Relaksasi."),
    e(1, "Feb 10", "World Pulses Day", "International", "International", "Kacang-kacangan (PBB)."),
    e(1, "Feb 10", "Umbrella Day", "Global", "Lifestyle", "Payung."),
    e(1, "Feb 11", "Women in Science", "International", "International", "STEM wanita."),
    e(1, "Feb 11", "Inventors' Day", "USA", "National", "Thomas Edison."),
    e(1, "Feb 11", "Guitar Day", "Global", "Music", "Gitar."),
    e(1, "Feb 11", "Make a Friend Day", "Global", "Lifestyle", "Sosial."),
    e(1, "Feb 12", "Darwin Day", "International", "International", "Evolusi."),
    e(1, "Feb 12", "Lincoln's Birthday", "USA", "National", "Presiden AS."),
    e(1, "Feb 12", "Plum Pudding Day", "Global", "Lifestyle", "Hidangan penutup."),
    e(1, "Feb 13", "World Radio Day", "International", "Arts", "UNESCO."),
    e(1, "Feb 13", "Galentine's Day", "Global", "Lifestyle", "Sahabat wanita."),
    e(1, "Feb 13", "Tortellini Day", "Global", "Lifestyle", "Pasta Italia."),
    e(1, "Feb 14", "Valentine's Day", "Global", "Lifestyle", "Hari kasih sayang."),
    e(1, "Feb 14", "Book Giving Day", "Global", "Arts", "Beri buku."),
    e(1, "Feb 14", "Ferris Wheel Day", "Global", "History", "Penemuan bianglala."),
    e(1, "Feb 15", "Maha Shivaratri", "India", "Religious", "Festival Hindu."),
    e(1, "Feb 15", "Hippo Day", "International", "International", "Kuda nil."),
    e(1, "Feb 15", "Singles Awareness", "Global", "Lifestyle", "Para lajang."),
    e(1, "Feb 16", "Presidents' Day", "USA", "National", "Hari Presiden."),
    e(1, "Feb 16", "Almond Day", "Global", "Lifestyle", "Kacang almond."),
    e(1, "Feb 17", "Chinese New Year", "China", "Cultural", "Tahun Baru Imlek."),
    e(1, "Feb 17", "Random Acts Kindness", "Global", "Lifestyle", "Berbuat baik."),
    e(1, "Feb 17", "Mardi Gras", "Global", "Cultural", "Pesta perayaan."),
    e(1, "Feb 18", "Awal Ramadan 1447 H", "Islamic", "Religious", "Bulan Puasa dimulai."),
    e(1, "Feb 18", "Ash Wednesday", "Christian", "Religious", "Rabu Abu."),
    e(1, "Feb 18", "Battery Day", "International", "International", "Alessandro Volta."),
    e(1, "Feb 18", "Drink Wine Day", "Global", "Lifestyle", "Minum anggur."),
    e(1, "Feb 18", "Pluto Day", "International", "International", "Penemuan Pluto."),
    e(1, "Feb 19", "Shivaji Jayanti", "India", "Regional", "Raja Maratha."),
    e(1, "Feb 19", "Tug of War Day", "Global", "Sports", "Tarik tambang."),
    e(1, "Feb 19", "Chocolate Mint Day", "Global", "Lifestyle", "Cokelat mint."),
    e(1, "Feb 20", "Social Justice Day", "International", "Organization", "PBB."),
    e(1, "Feb 20", "Love Your Pet Day", "Global", "Lifestyle", "Hewan peliharaan."),
    e(1, "Feb 20", "Cherry Pie Day", "Global", "Lifestyle", "Pai ceri."),
    e(1, "Feb 21", "Mother Language Day", "International", "Cultural", "Bahasa ibu."),
    e(1, "Feb 21", "Pancake Day", "Global", "Lifestyle", "Kue dadar."),
    e(1, "Feb 22", "Thinking Day", "Scouts", "Organization", "Pramuka."),
    e(1, "Feb 22", "Winter Olympics Ends", "Italy", "Sports", "Penutupan Olimpiade."),
    e(1, "Feb 22", "Margarita Day", "Global", "Lifestyle", "Minuman."),
    e(1, "Feb 23", "Banana Bread Day", "USA", "Lifestyle", "Roti pisang."),
    e(1, "Feb 23", "Tennis Day", "Global", "Sports", "Olahraga."),
    e(1, "Feb 23", "Tile Day", "Global", "Arts", "Seni ubin."),
    e(1, "Feb 24", "Bartender Day", "Global", "Lifestyle", "Profesi."),
    e(1, "Feb 24", "Tortilla Chip Day", "USA", "Lifestyle", "Camilan jagung."),
    e(1, "Feb 25", "Kuwait National Day", "Kuwait", "National", "Kemerdekaan."),
    e(1, "Feb 25", "Clam Chowder Day", "USA", "Lifestyle", "Sup kerang."),
    e(1, "Feb 26", "Pistachio Day", "Global", "Lifestyle", "Kacang."),
    e(1, "Feb 26", "Tell a Fairy Tale Day", "Global", "Arts", "Dongeng."),
    e(1, "Feb 27", "Polar Bear Day", "International", "International", "Beruang kutub."),
    e(1, "Feb 27", "NGO Day", "International", "Organization", "Lembaga non-profit."),
    e(1, "Feb 27", "Pokemon Day", "Global", "Lifestyle", "Game."),
    e(1, "Feb 28", "National Science Day", "India", "National", "Efek Raman."),
    e(1, "Feb 28", "Rare Disease Day", "International", "International", "Penyakit langka."),
    e(1, "Feb 28", "Tooth Fairy Day", "USA", "Cultural", "Peri gigi."),

    // --- MARET ---
    e(2, "Mar 1", "Women's History Month", "Global", "Cultural", ""),
    e(2, "Mar 1", "National Nutrition Month", "Global", "Health", ""),
    e(2, "Mar 1", "Irish-American Heritage Month", "Global", "Cultural", ""),
    e(2, "Mar 1", "Endometriosis Awareness Month", "Global", "Health", ""),
    e(2, "Mar 1", "Multiple Sclerosis Awareness Month", "Global", "Health", ""),
    e(2, "Mar 1", "National Celery Month", "Global", "Food & Beverage", ""),
    e(2, "Mar 1", "National Noodle Month", "Global", "Food & Beverage", ""),
    e(2, "Mar 1", "National Peanut Month", "Global", "Food & Beverage", ""),
    e(2, "Mar 1", "National Craft Month", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 1", "Asset Management Awareness Month", "Global", "Business", ""),
    e(2, "Mar 1", "Bleeding Disorders Awareness Month", "Global", "Health", ""),
    e(2, "Mar 1", "Brain Injury Awareness Month", "Global", "Health", ""),
    e(2, "Mar 1", "National Kidney Month", "Global", "Health", ""),
    e(2, "Mar 1", "Zero Discrimination Day", "Global", "Cause", ""),
    e(2, "Mar 1", "National Peanut Butter Lover's Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 1", "World Compliment Day", "Global", "Relationship", ""),
    e(2, "Mar 1", "National Pig Day", "Global", "Animal", ""),
    e(2, "Mar 1", "St. David's Day", "Global", "Cultural", ""),
    e(2, "Mar 1", "Self-Injury Awareness Day", "Global", "Health", ""),
    e(2, "Mar 2", "National Read Across America Day", "Global", "Education", ""),
    e(2, "Mar 2", "Old Stuff Day", "Global", "Fun", ""),
    e(2, "Mar 2", "Texas Independence Day", "Global", "Historical", ""),
    e(2, "Mar 3", "World Wildlife Day", "Global", "Animal", ""),
    e(2, "Mar 3", "National Anthem Day", "Global", "Historical", ""),
    e(2, "Mar 3", "National I Want You to be Happy Day", "Global", "Lifestyle", ""),
    e(2, "Mar 3", "National Cold Cuts Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 4", "National Grammar Day", "Global", "Education", ""),
    e(2, "Mar 4", "National Pound Cake Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 4", "Marching Band Day", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 4", "National Sons Day", "Global", "Relationship", ""),
    e(2, "Mar 5", "National Cheese Doodle Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 5", "Multiple Personality Day", "Global", "Health", ""),
    e(2, "Mar 5", "Dissociative Identity Disorder Awareness Day", "Global", "Health", ""),
    e(2, "Mar 6", "National Dentist's Day", "Global", "Health", ""),
    e(2, "Mar 6", "National Oreo Cookie Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 6", "National Dress Day", "Global", "Fashion", ""),
    e(2, "Mar 6", "Employee Appreciation Day", "Global", "Business", ""),
    e(2, "Mar 7", "National Cereal Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 7", "National Be Heard Day", "Global", "Business", ""),
    e(2, "Mar 7", "National Flapjack Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 8", "International Women's Day", "Global", "Cause", ""),
    e(2, "Mar 8", "National Proofreading Day", "Global", "Special Interest", ""),
    e(2, "Mar 8", "National Peanut Cluster Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 9", "National Meatball Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 9", "Barbie Day", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 9", "National Get Over It Day", "Global", "Lifestyle", ""),
    e(2, "Mar 10", "Mario Day (MAR10 Day)", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 10", "National Pack Your Lunch Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 10", "Harriet Tubman Day", "Global", "Historical", ""),
    e(2, "Mar 11", "World Plumbing Day", "Global", "Special Interest", ""),
    e(2, "Mar 11", "National Johnny Appleseed Day", "Global", "Historical", ""),
    e(2, "Mar 11", "National Promposal Day", "Global", "Relationship", ""),
    e(2, "Mar 12", "National Plant a Flower Day", "Global", "Nature", ""),
    e(2, "Mar 12", "National Girl Scout Day", "Global", "Special Interest", ""),
    e(2, "Mar 12", "World Kidney Day", "Global", "Health", ""),
    e(2, "Mar 13", "National Earmuff Day", "Global", "Fun", ""),
    e(2, "Mar 13", "National Jewel Day", "Global", "Fashion", ""),
    e(2, "Mar 13", "National K9 Veterans Day", "Global", "Animal", ""),
    e(2, "Mar 14", "Pi Day", "Global", "Science", ""),
    e(2, "Mar 14", "National Potato Chip Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 14", "Learn About Butterflies Day", "Global", "Animal", ""),
    e(2, "Mar 15", "World Consumer Rights Day", "Global", "Cause", ""),
    e(2, "Mar 15", "National Shoe the World Day", "Global", "Cause", ""),
    e(2, "Mar 15", "Ides of March", "Global", "Historical", ""),
    e(2, "Mar 16", "National Panda Day", "Global", "Animal", ""),
    e(2, "Mar 16", "National Freedom of Information Day", "Global", "Civic", ""),
    e(2, "Mar 16", "National Artichoke Heart Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 17", "St. Patrick's Day", "Global", "Cultural", ""),
    e(2, "Mar 17", "National Corned Beef and Cabbage Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 18", "Global Recycling Day", "Global", "Environment", ""),
    e(2, "Mar 18", "Awkward Moments Day", "Global", "Fun", ""),
    e(2, "Mar 18", "National Sloppy Joe Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 19", "National Let's Laugh Day", "Global", "Fun", ""),
    e(2, "Mar 19", "National Poultry Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 19", "St. Joseph's Day", "Global", "Religious", ""),
    e(2, "Mar 20", "International Day of Happiness", "Global", "Cause", ""),
    e(2, "Mar 20", "Spring Equinox", "Global", "Nature", ""),
    e(2, "Mar 20", "World Oral Health Day", "Global", "Health", ""),
    e(2, "Mar 20", "National Ravioli Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 21", "World Down Syndrome Day", "Global", "Health", ""),
    e(2, "Mar 21", "World Poetry Day", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 21", "International Day of Forests", "Global", "Nature", ""),
    e(2, "Mar 21", "National Single Parent Day", "Global", "Relationship", ""),
    e(2, "Mar 21", "National French Bread Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 22", "World Water Day", "Global", "Environment", ""),
    e(2, "Mar 22", "National Goof Off Day", "Global", "Fun", ""),
    e(2, "Mar 22", "National Bavarian Crepes Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 23", "National Puppy Day", "Global", "Animal", ""),
    e(2, "Mar 23", "World Meteorological Day", "Global", "Science", ""),
    e(2, "Mar 23", "National Chia Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 24", "World Tuberculosis Day", "Global", "Health", ""),
    e(2, "Mar 24", "National Cheesesteak Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 24", "National Chocolate Covered Raisin Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 25", "International Waffle Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 25", "Tolkien Reading Day", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 25", "National Medal of Honor Day", "Global", "Historical", ""),
    e(2, "Mar 26", "Epilepsy Awareness Day (Purple Day)", "Global", "Health", ""),
    e(2, "Mar 26", "National Spinach Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 26", "Make Up Your Own Holiday Day", "Global", "Fun", ""),
    e(2, "Mar 27", "World Theatre Day", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 27", "National Spanish Paella Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 27", "International Medical Use of Blood Day", "Global", "Health", ""),
    e(2, "Mar 28", "Earth Hour", "Global", "Environment", ""),
    e(2, "Mar 28", "National Something on a Stick Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 28", "Respect Your Cat Day", "Global", "Animal", ""),
    e(2, "Mar 29", "National Mom and Pop Business Owners Day", "Global", "Business", ""),
    e(2, "Mar 29", "National Lemon Chiffon Cake Day", "Global", "Food & Beverage", ""),
    e(2, "Mar 29", "Vietnam Veterans Day", "Global", "Historical", ""),
    e(2, "Mar 30", "National Doctor's Day", "Global", "Health", ""),
    e(2, "Mar 30", "National Take a Walk in the Park Day", "Global", "Nature", ""),
    e(2, "Mar 30", "Pencil Day", "Global", "Special Interest", ""),
    e(2, "Mar 31", "International Transgender Day of Visibility", "Global", "Cause", ""),
    e(2, "Mar 31", "World Backup Day", "Global", "Technology", ""),
    e(2, "Mar 31", "National Crayon Day", "Global", "Arts & Entertainment", ""),
    e(2, "Mar 31", "National Tater Day", "Global", "Food & Beverage", ""),

    // --- APRIL ---
    e(3, "Apr 1", "Autism Awareness Month", "Global", "Health", ""),
    e(3, "Apr 1", "Earth Month", "Global", "Environment", ""),
    e(3, "Apr 1", "National Poetry Month", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 1", "Jazz Appreciation Month", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 1", "Stress Awareness Month", "Global", "Health", ""),
    e(3, "Apr 1", "Parkinson's Awareness Month", "Global", "Health", ""),
    e(3, "Apr 1", "Arab American Heritage Month", "Global", "Cultural", ""),
    e(3, "Apr 1", "National Child Abuse Prevention Month", "Global", "Cause", ""),
    e(3, "Apr 1", "National Volunteer Month", "Global", "Cause", ""),
    e(3, "Apr 1", "National Pet Month", "Global", "Animal", ""),
    e(3, "Apr 1", "National Humor Month", "Global", "Fun", ""),
    e(3, "Apr 1", "Keep America Beautiful Month", "Global", "Environment", ""),
    e(3, "Apr 1", "April Fools' Day", "Global", "Fun", ""),
    e(3, "Apr 1", "National Sourdough Bread Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 1", "National Burrito Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 1", "International Fun at Work Day", "Global", "Lifestyle", ""),
    e(3, "Apr 2", "World Autism Awareness Day", "Global", "Health", ""),
    e(3, "Apr 2", "International Children's Book Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 2", "National Peanut Butter and Jelly Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 2", "National Ferret Day", "Global", "Animal", ""),
    e(3, "Apr 3", "World Party Day", "Global", "Fun", ""),
    e(3, "Apr 3", "National Find a Rainbow Day", "Global", "Nature", ""),
    e(3, "Apr 3", "National Chocolate Mousse Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 4", "World Rat Day", "Global", "Animal", ""),
    e(3, "Apr 4", "National Hug a Newsperson Day", "Global", "Appreciation", ""),
    e(3, "Apr 4", "Vitamin C Day", "Global", "Health", ""),
    e(3, "Apr 4", "School Librarian Day", "Global", "Education", ""),
    e(3, "Apr 5", "National Deep Dish Pizza Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 5", "Read a Road Map Day", "Global", "Fun", ""),
    e(3, "Apr 5", "First Contact Day", "Global", "Special Interest", ""),
    e(3, "Apr 6", "National Tartan Day", "Global", "Cultural", ""),
    e(3, "Apr 6", "National Caramel Popcorn Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 6", "International Day of Sport for Development and Peace", "Global", "Cause", ""),
    e(3, "Apr 7", "World Health Day", "Global", "Health", ""),
    e(3, "Apr 7", "National Beer Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 7", "National No Housework Day", "Global", "Lifestyle", ""),
    e(3, "Apr 8", "National Empanada Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 8", "Draw a Bird Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 8", "Zoo Lovers Day", "Global", "Animal", ""),
    e(3, "Apr 9", "National Unicorn Day", "Global", "Fun", ""),
    e(3, "Apr 9", "National Winston Churchill Day", "Global", "Historical", ""),
    e(3, "Apr 9", "Name Yourself Day", "Global", "Fun", ""),
    e(3, "Apr 10", "National Siblings Day", "Global", "Relationship", ""),
    e(3, "Apr 10", "National Farm Animals Day", "Global", "Animal", ""),
    e(3, "Apr 10", "Encourage a Young Writer Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 11", "National Pet Day", "Global", "Animal", ""),
    e(3, "Apr 11", "National Cheese Fondue Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 11", "Barbershop Quartet Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 12", "International Day of Human Space Flight", "Global", "Science", ""),
    e(3, "Apr 12", "National Grilled Cheese Sandwich Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 12", "National Licorice Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 13", "National Scrabble Day", "Global", "Games", ""),
    e(3, "Apr 13", "National Thomas Jefferson Day", "Global", "Historical", ""),
    e(3, "Apr 13", "Make Lunch Count Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 14", "National Dolphin Day", "Global", "Animal", ""),
    e(3, "Apr 14", "National Pecan Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 14", "Look Up at the Sky Day", "Global", "Nature", ""),
    e(3, "Apr 15", "World Art Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 15", "Tax Day", "Global", "Civic", ""),
    e(3, "Apr 15", "National Laundry Day", "Global", "Lifestyle", ""),
    e(3, "Apr 15", "Titanic Remembrance Day", "Global", "Historical", ""),
    e(3, "Apr 16", "National Wear Your Pajamas to Work Day", "Global", "Fun", ""),
    e(3, "Apr 16", "National Orchid Day", "Global", "Nature", ""),
    e(3, "Apr 16", "National Eggs Benedict Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 17", "National Haiku Poetry Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 17", "National Cheese Ball Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 17", "Bat Appreciation Day", "Global", "Animal", ""),
    e(3, "Apr 18", "World Heritage Day", "Global", "Cultural", ""),
    e(3, "Apr 18", "National Animal Crackers Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 18", "National Lineman Appreciation Day", "Global", "Appreciation", ""),
    e(3, "Apr 19", "National Garlic Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 19", "Bicycle Day", "Global", "Historical", ""),
    e(3, "Apr 19", "National Amaretto Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 20", "Chinese Language Day", "Global", "Cultural", ""),
    e(3, "Apr 20", "National Look-Alike Day", "Global", "Fun", ""),
    e(3, "Apr 20", "420 Day", "Global", "Special Interest", ""),
    e(3, "Apr 21", "World Creativity and Innovation Day", "Global", "Special Interest", ""),
    e(3, "Apr 21", "National Kindergarten Day", "Global", "Education", ""),
    e(3, "Apr 21", "National Tea Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 22", "Earth Day", "Global", "Environment", ""),
    e(3, "Apr 22", "National Jelly Bean Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 22", "Administrative Professionals Day", "Global", "Appreciation", ""),
    e(3, "Apr 23", "World Book Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 23", "National Picnic Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 23", "English Language Day", "Global", "Cultural", ""),
    e(3, "Apr 24", "Fashion Revolution Day", "Global", "Cause", ""),
    e(3, "Apr 24", "National Pigs in a Blanket Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 24", "Arbor Day", "Global", "Environment", ""),
    e(3, "Apr 25", "World Malaria Day", "Global", "Health", ""),
    e(3, "Apr 25", "National DNA Day", "Global", "Science", ""),
    e(3, "Apr 25", "World Penguin Day", "Global", "Animal", ""),
    e(3, "Apr 26", "World Intellectual Property Day", "Global", "Civic", ""),
    e(3, "Apr 26", "National Pretzel Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 26", "Alien Day", "Global", "Special Interest", ""),
    e(3, "Apr 27", "World Graphic Design Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 27", "National Prime Rib Day", "Global", "Food & Beverage", ""),
    e(3, "Apr 27", "Tell a Story Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 28", "World Day for Safety and Health at Work", "Global", "Cause", ""),
    e(3, "Apr 28", "National Superhero Day", "Global", "Fun", ""),
    e(3, "Apr 28", "Stop Food Waste Day", "Global", "Cause", ""),
    e(3, "Apr 29", "International Dance Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 29", "National Zipper Day", "Global", "Historical", ""),
    e(3, "Apr 29", "World Wish Day", "Global", "Cause", ""),
    e(3, "Apr 30", "International Jazz Day", "Global", "Arts & Entertainment", ""),
    e(3, "Apr 30", "National Honesty Day", "Global", "Lifestyle", ""),
    e(3, "Apr 30", "National Adopt a Shelter Pet Day", "Global", "Animal", ""),
    e(3, "Apr 30", "National Bubble Tea Day", "Global", "Food & Beverage", ""),

    // --- MEI ---
    e(4, "May 1", "May Day", "Global", "General", ""),
    e(4, "May 1", "Beltane", "Global", "General", ""),
    e(4, "May 1", "Mother Goose Day", "Global", "General", ""),
    e(4, "May 1", "Save The Rhino Day", "Global", "General", ""),
    e(4, "May 1", "National Loyalty Day", "Global", "General", ""),
    e(4, "May 2", "Baby Day", "Global", "General", ""),
    e(4, "May 2", "Free Comic Book Day", "Global", "General", ""),
    e(4, "May 2", "World Tuna Day", "Global", "General", ""),
    e(4, "May 2", "National Fitness Day", "Global", "General", ""),
    e(4, "May 3", "World Press Freedom Day", "Global", "General", ""),
    e(4, "May 3", "National Paranormal Day", "Global", "General", ""),
    e(4, "May 3", "Lumpy Rug Day", "Global", "General", ""),
    e(4, "May 4", "Star Wars Day (May the 4th)", "Global", "General", ""),
    e(4, "May 4", "International Firefighters' Day", "Global", "General", ""),
    e(4, "May 4", "National Orange Juice Day", "Global", "General", ""),
    e(4, "May 4", "Bird Day", "Global", "General", ""),
    e(4, "May 5", "Cinco de Mayo", "Global", "General", ""),
    e(4, "May 5", "National Teacher Day", "Global", "General", ""),
    e(4, "May 5", "African World Heritage Day", "Global", "General", ""),
    e(4, "May 6", "National Nurses Day", "Global", "General", ""),
    e(4, "May 6", "International No Diet Day", "Global", "General", ""),
    e(4, "May 6", "National Beverage Day", "Global", "General", ""),
    e(4, "May 7", "National Day of Prayer", "Global", "General", ""),
    e(4, "May 7", "World Password Day", "Global", "General", ""),
    e(4, "May 7", "National Cosmopolitan Day", "Global", "General", ""),
    e(4, "May 8", "World Red Cross Day", "Global", "General", ""),
    e(4, "May 8", "Victory in Europe (VE) Day", "Global", "General", ""),
    e(4, "May 8", "National Have a Coke Day", "Global", "General", ""),
    e(4, "May 9", "Europe Day", "Global", "General", ""),
    e(4, "May 9", "National Moscato Day", "Global", "General", ""),
    e(4, "May 9", "Lost Sock Memorial Day", "Global", "General", ""),
    e(4, "May 10", "Mother's Day", "Global", "General", ""),
    e(4, "May 10", "Clean Up Your Room Day", "Global", "General", ""),
    e(4, "May 10", "National Shrimp Day", "Global", "General", ""),
    e(4, "May 11", "Eat What You Want Day", "Global", "General", ""),
    e(4, "May 11", "National Twilight Zone Day", "Global", "General", ""),
    e(4, "May 12", "International Nurses Day", "Global", "General", ""),
    e(4, "May 12", "National Nutty Fudge Day", "Global", "General", ""),
    e(4, "May 12", "Fibromyalgia Awareness Day", "Global", "General", ""),
    e(4, "May 13", "National Apple Pie Day", "Global", "General", ""),
    e(4, "May 13", "World Cocktail Day", "Global", "General", ""),
    e(4, "May 13", "National Frog Jumping Day", "Global", "General", ""),
    e(4, "May 14", "National Dance Like a Chicken Day", "Global", "General", ""),
    e(4, "May 14", "National Decency Day", "Global", "General", ""),
    e(4, "May 15", "International Day of Families", "Global", "General", ""),
    e(4, "May 15", "National Chocolate Chip Day", "Global", "General", ""),
    e(4, "May 15", "Endangered Species Day", "Global", "General", ""),
    e(4, "May 16", "International Day of Light", "Global", "General", ""),
    e(4, "May 16", "National Love a Tree Day", "Global", "General", ""),
    e(4, "May 16", "National Sea Monkey Day", "Global", "General", ""),
    e(4, "May 17", "World Telecommunication Day", "Global", "General", ""),
    e(4, "May 17", "National Pack Rat Day", "Global", "General", ""),
    e(4, "May 17", "National Walnut Day", "Global", "General", ""),
    e(4, "May 18", "International Museum Day", "Global", "General", ""),
    e(4, "May 18", "National Cheese Souffle Day", "Global", "General", ""),
    e(4, "May 19", "National Devil's Food Cake Day", "Global", "General", ""),
    e(4, "May 19", "May Ray Day", "Global", "General", ""),
    e(4, "May 20", "World Bee Day", "Global", "General", ""),
    e(4, "May 20", "National Rescue Dog Day", "Global", "General", ""),
    e(4, "May 20", "National Quiche Lorraine Day", "Global", "General", ""),
    e(4, "May 21", "International Tea Day", "Global", "General", ""),
    e(4, "May 21", "National Strawberries and Cream Day", "Global", "General", ""),
    e(4, "May 21", "National Memo Day", "Global", "General", ""),
    e(4, "May 22", "International Day for Biological Diversity", "Global", "General", ""),
    e(4, "May 22", "National Maritime Day", "Global", "General", ""),
    e(4, "May 22", "World Goth Day", "Global", "General", ""),
    e(4, "May 23", "World Turtle Day", "Global", "General", ""),
    e(4, "May 23", "National Taffy Day", "Global", "General", ""),
    e(4, "May 23", "Lucky Penny Day", "Global", "General", ""),
    e(4, "May 24", "National Scavenger Hunt Day", "Global", "General", ""),
    e(4, "May 24", "Brother's Day", "Global", "General", ""),
    e(4, "May 24", "National Escargot Day", "Global", "General", ""),
    e(4, "May 25", "Towel Day", "Global", "General", ""),
    e(4, "May 25", "National Wine Day", "Global", "General", ""),
    e(4, "May 25", "African Liberation Day", "Global", "General", ""),
    e(4, "May 26", "National Blueberry Cheesecake Day", "Global", "General", ""),
    e(4, "May 26", "National Paper Airplane Day", "Global", "General", ""),
    e(4, "May 27", "National Sunscreen Day", "Global", "General", ""),
    e(4, "May 27", "National Cellophane Tape Day", "Global", "General", ""),
    e(4, "May 28", "Amnesty International Day", "Global", "General", ""),
    e(4, "May 28", "National Hamburger Day", "Global", "General", ""),
    e(4, "May 28", "Menstrual Hygiene Day", "Global", "General", ""),
    e(4, "May 29", "International Day of UN Peacemakers", "Global", "General", ""),
    e(4, "May 29", "National Paperclip Day", "Global", "General", ""),
    e(4, "May 29", "Learn About Composting Day", "Global", "General", ""),
    e(4, "May 30", "National Mint Julep Day", "Global", "General", ""),
    e(4, "May 30", "World MS Day", "Global", "General", ""),
    e(4, "May 30", "International Hug Your Cat Day", "Global", "General", ""),
    e(4, "May 30", "National Creativity Day", "Global", "General", ""),
    e(4, "May 30", "Fakesgiving", "Global", "General", ""),
    e(4, "May 30", "Loomis Day", "Global", "General", ""),
    e(4, "May 30", "National E-Bike Day", "Global", "General", ""),
    e(4, "May 31", "World No Tobacco Day", "Global", "General", ""),
    e(4, "May 31", "National Macaroon Day", "Global", "General", ""),
    e(4, "May 31", "Save Your Hearing Day", "Global", "General", ""),

    // --- JUNI ---
    e(5, "Jun 1", "Pride Month", "Global", "Cultural", ""),
    e(5, "Jun 1", "Men's Health Month", "Global", "Health", ""),
    e(5, "Jun 1", "Alzheimer's and Brain Awareness Month", "Global", "Health", ""),
    e(5, "Jun 1", "African-American Music Appreciation Month", "Global", "Cultural", ""),
    e(5, "Jun 1", "National Oceans Month", "Global", "Environment", ""),
    e(5, "Jun 1", "PTSD Awareness Month", "Global", "Health", ""),
    e(5, "Jun 1", "National Safety Month", "Global", "Health", ""),
    e(5, "Jun 1", "Great Outdoors Month", "Global", "Nature", ""),
    e(5, "Jun 1", "Adopt-A-Cat Month", "Global", "Animal", ""),
    e(5, "Jun 1", "National Iced Tea Month", "Global", "Food & Beverage", ""),
    e(5, "Jun 1", "National Smile Month", "Global", "Health", ""),
    e(5, "Jun 1", "Global Day of Parents", "Global", "Relationship", ""),
    e(5, "Jun 1", "World Milk Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 1", "National Say Something Nice Day", "Global", "Relationship", ""),
    e(5, "Jun 1", "National Nail Polish Day", "Global", "Fashion", ""),
    e(5, "Jun 1", "National Olive Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 2", "National Rocky Road Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 2", "National Rotisserie Chicken Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 2", "Leave The Office Early Day", "Global", "Lifestyle", ""),
    e(5, "Jun 3", "World Bicycle Day", "Global", "Special Interest", ""),
    e(5, "Jun 3", "National Chocolate Macaroon Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 3", "National Egg Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 4", "National Cheese Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 4", "National Hug Your Cat Day", "Global", "Animal", ""),
    e(5, "Jun 4", "National Cognac Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 5", "World Environment Day", "Global", "Environment", ""),
    e(5, "Jun 5", "National Veggie Burger Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 5", "Hot Air Balloon Day", "Global", "Special Interest", ""),
    e(5, "Jun 6", "D-Day", "Global", "Historical", ""),
    e(5, "Jun 6", "National Drive-In Movie Day", "Global", "Arts & Entertainment", ""),
    e(5, "Jun 6", "National Yo-Yo Day", "Global", "Fun", ""),
    e(5, "Jun 6", "National Eyewear Day", "Global", "Fashion", ""),
    e(5, "Jun 7", "World Food Safety Day", "Global", "Health", ""),
    e(5, "Jun 7", "National Chocolate Ice Cream Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 7", "National VCR Day", "Global", "Technology", ""),
    e(5, "Jun 8", "World Oceans Day", "Global", "Environment", ""),
    e(5, "Jun 8", "National Best Friends Day", "Global", "Relationship", ""),
    e(5, "Jun 8", "Upsy Daisy Day", "Global", "Fun", ""),
    e(5, "Jun 9", "National Donald Duck Day", "Global", "Arts & Entertainment", ""),
    e(5, "Jun 9", "National Strawberry Rhubarb Pie Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 10", "National Iced Tea Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 10", "National Ballpoint Pen Day", "Global", "Historical", ""),
    e(5, "Jun 10", "National Herb and Spice Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 11", "National Making Life Beautiful Day", "Global", "Lifestyle", ""),
    e(5, "Jun 11", "National Corn on the Cob Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 12", "World Day Against Child Labour", "Global", "Cause", ""),
    e(5, "Jun 12", "National Peanut Butter Cookie Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 12", "National Red Rose Day", "Global", "Nature", ""),
    e(5, "Jun 12", "Loving Day", "Global", "Historical", ""),
    e(5, "Jun 13", "National Weed Your Garden Day", "Global", "Nature", ""),
    e(5, "Jun 13", "National Sewing Machine Day", "Global", "Special Interest", ""),
    e(5, "Jun 14", "World Blood Donor Day", "Global", "Health", ""),
    e(5, "Jun 14", "Flag Day", "Global", "Federal", ""),
    e(5, "Jun 14", "National Bourbon Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 14", "National Strawberry Shortcake Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 15", "World Elder Abuse Awareness Day", "Global", "Cause", ""),
    e(5, "Jun 15", "National Nature Photography Day", "Global", "Nature", ""),
    e(5, "Jun 15", "National Smile Power Day", "Global", "Lifestyle", ""),
    e(5, "Jun 16", "National Fudge Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 16", "Fresh Veggies Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 17", "National Eat Your Vegetables Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 17", "National Apple Strudel Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 18", "International Sushi Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 18", "National Splurge Day", "Global", "Fun", ""),
    e(5, "Jun 18", "National Go Fishing Day", "Global", "Special Interest", ""),
    e(5, "Jun 19", "Juneteenth", "Global", "Federal", ""),
    e(5, "Jun 19", "National Martini Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 19", "National Watch Day", "Global", "Fashion", ""),
    e(5, "Jun 19", "Garfield the Cat Day", "Global", "Arts & Entertainment", ""),
    e(5, "Jun 20", "World Refugee Day", "Global", "Cause", ""),
    e(5, "Jun 20", "National Ice Cream Soda Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 20", "National Vanilla Milkshake Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 21", "International Day of Yoga", "Global", "Health", ""),
    e(5, "Jun 21", "World Music Day", "Global", "Arts & Entertainment", ""),
    e(5, "Jun 21", "National Selfie Day", "Global", "Fun", ""),
    e(5, "Jun 21", "Summer Solstice", "Global", "Nature", ""),
    e(5, "Jun 22", "National Onion Rings Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 22", "National Chocolate Eclair Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 23", "International Widows' Day", "Global", "Cause", ""),
    e(5, "Jun 23", "National Pink Day", "Global", "Fun", ""),
    e(5, "Jun 23", "National Hydration Day", "Global", "Health", ""),
    e(5, "Jun 24", "National Pralines Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 24", "Fairy Day", "Global", "Fun", ""),
    e(5, "Jun 24", "Upcycling Day", "Global", "Environment", ""),
    e(5, "Jun 25", "Day of the Seafarer", "Global", "Cause", ""),
    e(5, "Jun 25", "National Strawberry Parfait Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 25", "Global Beatles Day", "Global", "Arts & Entertainment", ""),
    e(5, "Jun 26", "National Chocolate Pudding Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 26", "National Beautician's Day", "Global", "Appreciation", ""),
    e(5, "Jun 27", "National Sunglasses Day", "Global", "Fashion", ""),
    e(5, "Jun 27", "National Onion Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 28", "National Paul Bunyan Day", "Global", "Historical", ""),
    e(5, "Jun 28", "National Tapioca Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 29", "National Camera Day", "Global", "Technology", ""),
    e(5, "Jun 29", "National Waffle Iron Day", "Global", "Food & Beverage", ""),
    e(5, "Jun 30", "Social Media Day", "Global", "Technology", ""),
    e(5, "Jun 30", "International Asteroid Day", "Global", "Science", ""),
    e(5, "Jun 30", "National Meteor Watch Day", "Global", "Science", ""),
    e(5, "Jun 30", "National OOTD Day", "Global", "Fashion", ""),

    // --- JULI ---
    e(6, "Jul 1", "Canada Day", "Canada", "National", "Nasional."),
    e(6, "Jul 2", "World UFO Day", "Global", "Lifestyle", "Fenomena antariksa."),
    e(6, "Jul 3", "Plastic Bag Free Day", "Global", "International", "Lingkungan."),
    e(6, "Jul 4", "Independence Day", "USA", "National", "Kemerdekaan."),
    e(6, "Jul 5", "Bikini Day", "Global", "Lifestyle", "Fashion."),
    e(6, "Jul 6", "World Zoonoses Day", "International", "International", "Kesehatan."),
    e(6, "Jul 7", "World Chocolate Day", "Global", "Lifestyle", "Cokelat."),
    e(6, "Jul 8", "Video Game Day", "Global", "Lifestyle", "Permainan video."),
    e(6, "Jul 9", "Independence Day", "Argentina", "National", "Kemerdekaan."),
    e(6, "Jul 10", "Teddy Bear Picnic Day", "Global", "Lifestyle", "Anak-anak."),
    e(6, "Jul 11", "Population Day", "International", "International", "Penduduk."),
    e(6, "Jul 12", "Simplicity Day", "Global", "Lifestyle", "Hidup sederhana."),
    e(6, "Jul 13", "Rock Day", "Global", "Music", "Musik Rock."),
    e(6, "Jul 14", "Bastille Day", "France", "National", "Revolusi."),
    e(6, "Jul 15", "World Youth Skills Day", "International", "International", "Keterampilan."),
    e(6, "Jul 16", "World Snake Day", "Global", "International", "Satwa."),
    e(6, "Jul 17", "World Emoji Day", "Global", "Lifestyle", "Emoji."),
    e(6, "Jul 18", "Mandela Day", "International", "Organization", "Mandela."),
    e(6, "Jul 19", "FIFA World Cup Final", "USA/MEX/CAN", "Sports", "Final Piala Dunia."),
    e(6, "Jul 20", "Moon Landing", "Global", "International", "Bulan."),
    e(6, "Jul 21", "Ice Cream Day", "USA", "Lifestyle", "Es krim."),
    e(6, "Jul 22", "World Brain Day", "International", "International", "Kesehatan."),
    e(6, "Jul 23", "Gorgeous Grandma Day", "Global", "Lifestyle", "Penghormatan nenek."),
    e(6, "Jul 24", "Cousins Day", "Global", "Lifestyle", "Keluarga."),
    e(6, "Jul 25", "World Drowning Prevention Day", "International", "International", "Keselamatan."),
    e(6, "Jul 26", "Conservation of Mangrove Day", "International", "International", "Ekosistem."),
    e(6, "Jul 27", "Walk on Stilts Day", "Global", "Lifestyle", "Unik."),
    e(6, "Jul 28", "Hepatitis Day", "International", "International", "WHO."),
    e(6, "Jul 29", "Tiger Day", "International", "International", "Harimau."),
    e(6, "Jul 30", "Friendship Day", "International", "Lifestyle", "Teman."),
    e(6, "Jul 31", "World Ranger Day", "International", "International", "Penjaga hutan."),
    e(6, "Jul", "Tour de France", "France", "Sports", "Cycling."),

    // --- AGUSTUS ---
    e(7, "Aug 1", "Swiss National Day", "Switzerland", "National", "Nasional."),
    e(7, "Aug 2", "Ice Cream Sandwich Day", "Global", "Lifestyle", "Camilan."),
    e(7, "Aug 3", "Watermelon Day", "Global", "Lifestyle", "Buah musim panas."),
    e(7, "Aug 4", "Friendship Day", "Global", "Lifestyle", "Persahabatan."),
    e(7, "Aug 5", "Work Like a Dog Day", "Global", "Lifestyle", "Etos kerja."),
    e(7, "Aug 6", "Hiroshima Day", "Japan", "History", "Peringatan perdamaian."),
    e(7, "Aug 7", "Lighthouse Day", "USA", "History", "Mercusuar."),
    e(7, "Aug 8", "ASEAN Day", "SE Asia", "Organization", "Regional."),
    e(7, "Aug 9", "Indigenous Peoples", "International", "International", "UN."),
    e(7, "Aug 10", "Lion Day", "International", "International", "Konservasi singa."),
    e(7, "Aug 11", "Son and Daughter Day", "USA", "Lifestyle", "Keluarga."),
    e(7, "Aug 12", "Intl Youth Day", "International", "International", "Youth."),
    e(7, "Aug 13", "Left-Handers Day", "Global", "Lifestyle", "Kidal."),
    e(7, "Aug 14", "Independence Day", "Pakistan", "National", "Kemerdekaan."),
    e(7, "Aug 15", "India Independence", "India", "National", "Freedom."),
    e(7, "Aug 16", "Roller Coaster Day", "Global", "Lifestyle", "Hiburan."),
    e(7, "Aug 17", "Indonesia Independence", "Indonesia", "National", "Merdeka."),
    e(7, "Aug 18", "Bad Poetry Day", "Global", "Arts", "Ekspresi kreatif."),
    e(7, "Aug 19", "Humanitarian Day", "International", "Organization", "Aid."),
    e(7, "Aug 19", "Photography Day", "Global", "Arts", "Photo."),
    e(7, "Aug 20", "Mosquito Day", "Global", "International", "Kesehatan."),
    e(7, "Aug 21", "Senior Citizens Day", "USA", "Lifestyle", "Warga senior."),
    e(7, "Aug 22", "Be an Angel Day", "Global", "Lifestyle", "Berbuat baik."),
    e(7, "Aug 23", "Remembrance Slave Trade", "International", "International", "Sejarah."),
    e(7, "Aug 24", "Pluto Demoted Day", "Global", "Science", "Astronomi."),
    e(7, "Aug 25", "Kiss and Make Up Day", "Global", "Lifestyle", "Rekonsiliasi."),
    e(7, "Aug 26", "Women's Equality", "USA", "National", "Kesetaraan."),
    e(7, "Aug 27", "Banana Lovers Day", "Global", "Lifestyle", "Buah."),
    e(7, "Aug 28", "Raksha Bandhan", "India", "Cultural", "Festival Hindu."),
    e(7, "Aug 29", "Nuclear Test Day", "International", "International", "Peace."),
    e(7, "Aug 30", "Beach Day", "Global", "Lifestyle", "Rekreasi."),
    e(7, "Aug 31", "Overdose Awareness Day", "International", "International", "Kesehatan."),
    e(7, "Aug", "US Open", "USA", "Sports", "Tennis."),

    // --- SEPTEMBER ---
    e(8, "Sep 1", "Acne Positivity Day", "Global", "General", ""),
    e(8, "Sep 1", "American Chess Day", "Global", "General", ""),
    e(8, "Sep 1", "Ginger Cat Appreciation Day", "Global", "General", ""),
    e(8, "Sep 1", "National Tofu Day", "Global", "General", ""),
    e(8, "Sep 1", "World Letter Writing Day", "Global", "General", ""),
    e(8, "Sep 1", "Building and Code Staff Appreciation Day", "Global", "General", ""),
    e(8, "Sep 1", "Cherry Popover Day", "Global", "General", ""),
    e(8, "Sep 1", "Chicken Boy Day", "Global", "General", ""),
    e(8, "Sep 1", "Emma M Nutt Day", "Global", "General", ""),
    e(8, "Sep 1", "National Child Identity Theft Awareness Day", "Global", "General", ""),
    e(8, "Sep 1", "National Little Black Dress Day", "Global", "General", ""),
    e(8, "Sep 1", "National Monterey County Fair Day", "Global", "General", ""),
    e(8, "Sep 2", "Calendar Adjustment Day", "Global", "General", ""),
    e(8, "Sep 2", "Global Talent Acquisition Day", "Global", "General", ""),
    e(8, "Sep 2", "National Blueberry Popsicle Day", "Global", "General", ""),
    e(8, "Sep 2", "World Coconut Day", "Global", "General", ""),
    e(8, "Sep 2", "Bison-ten Yell Day", "Global", "General", ""),
    e(8, "Sep 2", "Labor Day", "Global", "General", ""),
    e(8, "Sep 2", "VJ Day", "Global", "General", ""),
    e(8, "Sep 3", "National Welsh Rarebit Day", "Global", "General", ""),
    e(8, "Sep 3", "Skyscraper Day", "Global", "General", ""),
    e(8, "Sep 3", "U.S. Bowling League Day", "Global", "General", ""),
    e(8, "Sep 3", "International Cabernet Day", "Global", "General", ""),
    e(8, "Sep 4", "National Wildlife Day", "Global", "General", ""),
    e(8, "Sep 4", "National Macadamia Nut Day", "Global", "General", ""),
    e(8, "Sep 4", "Eat an Extra Dessert Day", "Global", "General", ""),
    e(8, "Sep 4", "National Food Bank Day", "Global", "General", ""),
    e(8, "Sep 4", "National Chianti Day", "Global", "General", ""),
    e(8, "Sep 5", "International Day of Charity", "Global", "General", ""),
    e(8, "Sep 5", "National Cheese Pizza Day", "Global", "General", ""),
    e(8, "Sep 5", "World Beard Day", "Global", "General", ""),
    e(8, "Sep 5", "International Bacon Day", "Global", "General", ""),
    e(8, "Sep 5", "World Samosa Day", "Global", "General", ""),
    e(8, "Sep 6", "National Read a Book Day", "Global", "General", ""),
    e(8, "Sep 6", "Fight Procrastination Day", "Global", "General", ""),
    e(8, "Sep 6", "National Coffee Ice Cream Day", "Global", "General", ""),
    e(8, "Sep 6", "Great Egg Toss Day", "Global", "General", ""),
    e(8, "Sep 7", "National Beer Lover's Day", "Global", "General", ""),
    e(8, "Sep 7", "National Salami Day", "Global", "General", ""),
    e(8, "Sep 7", "Superhuman Day", "Global", "General", ""),
    e(8, "Sep 7", "International Day of Clean Air", "Global", "General", ""),
    e(8, "Sep 7", "National Acorn Squash Day", "Global", "General", ""),
    e(8, "Sep 8", "International Literacy Day", "Global", "General", ""),
    e(8, "Sep 8", "Star Trek Day", "Global", "General", ""),
    e(8, "Sep 8", "National Ampersand Day", "Global", "General", ""),
    e(8, "Sep 8", "National Pediatric Hematology/Oncology Nurses Day", "Global", "General", ""),
    e(8, "Sep 9", "National Teddy Bear Day", "Global", "General", ""),
    e(8, "Sep 9", "International Sudoku Day", "Global", "General", ""),
    e(8, "Sep 9", "Care Bears Share Your Care Day", "Global", "General", ""),
    e(8, "Sep 9", "National Wiener Schnitzel Day", "Global", "General", ""),
    e(8, "Sep 10", "World Suicide Prevention Day", "Global", "General", ""),
    e(8, "Sep 10", "National TV Dinner Day", "Global", "General", ""),
    e(8, "Sep 10", "Swap Ideas Day", "Global", "General", ""),
    e(8, "Sep 10", "National Anti-Junk Light Day", "Global", "General", ""),
    e(8, "Sep 11", "Patriot Day", "Global", "General", ""),
    e(8, "Sep 11", "National Make Your Bed Day", "Global", "General", ""),
    e(8, "Sep 11", "National Hot Cross Bun Day", "Global", "General", ""),
    e(8, "Sep 11", "No News is Good News Day", "Global", "General", ""),
    e(8, "Sep 12", "National Video Games Day", "Global", "General", ""),
    e(8, "Sep 12", "National Chocolate Milkshake Day", "Global", "General", ""),
    e(8, "Sep 12", "National Day of Encouragement", "Global", "General", ""),
    e(8, "Sep 13", "Positive Thinking Day", "Global", "General", ""),
    e(8, "Sep 13", "National Peanut Day", "Global", "General", ""),
    e(8, "Sep 13", "Roald Dahl Day", "Global", "General", ""),
    e(8, "Sep 13", "National Kids Take Over The Kitchen Day", "Global", "General", ""),
    e(8, "Sep 14", "National Cream-Filled Donut Day", "Global", "General", ""),
    e(8, "Sep 14", "National Coloring Day", "Global", "General", ""),
    e(8, "Sep 14", "National Live Creative Day", "Global", "General", ""),
    e(8, "Sep 15", "International Day of Democracy", "Global", "General", ""),
    e(8, "Sep 15", "National Double Cheeseburger Day", "Global", "General", ""),
    e(8, "Sep 15", "National Linguine Day", "Global", "General", ""),
    e(8, "Sep 15", "Greenpeace Day", "Global", "General", ""),
    e(8, "Sep 16", "National Guacamole Day", "Global", "General", ""),
    e(8, "Sep 16", "National Play-Doh Day", "Global", "General", ""),
    e(8, "Sep 16", "World Ozone Day", "Global", "General", ""),
    e(8, "Sep 17", "Constitution Day", "Global", "General", ""),
    e(8, "Sep 17", "National Apple Dumpling Day", "Global", "General", ""),
    e(8, "Sep 17", "National Monte Cristo Day", "Global", "General", ""),
    e(8, "Sep 18", "National Cheeseburger Day", "Global", "General", ""),
    e(8, "Sep 18", "World Water Monitoring Day", "Global", "General", ""),
    e(8, "Sep 18", "First Love Day", "Global", "General", ""),
    e(8, "Sep 19", "International Talk Like a Pirate Day", "Global", "General", ""),
    e(8, "Sep 19", "National Butterscotch Pudding Day", "Global", "General", ""),
    e(8, "Sep 20", "National Pepperoni Pizza Day", "Global", "General", ""),
    e(8, "Sep 20", "National Fried Rice Day", "Global", "General", ""),
    e(8, "Sep 20", "National String Cheese Day", "Global", "General", ""),
    e(8, "Sep 21", "International Day of Peace", "Global", "General", ""),
    e(8, "Sep 21", "World Alzheimer's Day", "Global", "General", ""),
    e(8, "Sep 21", "National Pecan Cookie Day", "Global", "General", ""),
    e(8, "Sep 22", "Hobbit Day", "Global", "General", ""),
    e(8, "Sep 22", "World Rhino Day", "Global", "General", ""),
    e(8, "Sep 22", "National Ice Cream Cone Day", "Global", "General", ""),
    e(8, "Sep 22", "American Business Women's Day", "Global", "General", ""),
    e(8, "Sep 23", "Celebrate Bisexuality Day", "Global", "General", ""),
    e(8, "Sep 23", "International Day of Sign Languages", "Global", "General", ""),
    e(8, "Sep 23", "National Great American Pot Pie Day", "Global", "General", ""),
    e(8, "Sep 24", "National Punctuation Day", "Global", "General", ""),
    e(8, "Sep 24", "National Cherries Jubilee Day", "Global", "General", ""),
    e(8, "Sep 25", "National Comic Book Day", "Global", "General", ""),
    e(8, "Sep 25", "National Daughter's Day", "Global", "General", ""),
    e(8, "Sep 25", "National Cooking Day", "Global", "General", ""),
    e(8, "Sep 26", "National Pancake Day", "Global", "General", ""),
    e(8, "Sep 26", "National Dumpling Day", "Global", "General", ""),
    e(8, "Sep 26", "Johnny Appleseed Day", "Global", "General", ""),
    e(8, "Sep 27", "World Tourism Day", "Global", "General", ""),
    e(8, "Sep 27", "National Chocolate Milk Day", "Global", "General", ""),
    e(8, "Sep 27", "National Crush a Can Day", "Global", "General", ""),
    e(8, "Sep 28", "World Rabies Day", "Global", "General", ""),
    e(8, "Sep 28", "National Good Neighbor Day", "Global", "General", ""),
    e(8, "Sep 28", "National Drink Beer Day", "Global", "General", ""),
    e(8, "Sep 29", "World Heart Day", "Global", "General", ""),
    e(8, "Sep 29", "National Coffee Day", "Global", "General", ""),
    e(8, "Sep 29", "National Biscotti Day", "Global", "General", ""),
    e(8, "Sep 30", "International Translation Day", "Global", "General", ""),
    e(8, "Sep 30", "International Podcast Day", "Global", "General", ""),
    e(8, "Sep 30", "National Love People Day", "Global", "General", ""),
    e(8, "Sep 30", "National Chewing Gum Day", "Global", "General", ""),

    // --- OKTOBER ---
    e(9, "Oct 1", "Adopt a Shelter Dog Month", "Global", "Animal", ""),
    e(9, "Oct 1", "ADHD Awareness Month", "Global", "Health", ""),
    e(9, "Oct 1", "Breast Cancer Awareness Month", "Global", "Health", ""),
    e(9, "Oct 1", "Cybersecurity Awareness Month", "Global", "Special Interest", ""),
    e(9, "Oct 1", "Dyslexia Awareness Month", "Global", "Health", ""),
    e(9, "Oct 1", "Domestic Violence Awareness Month", "Global", "Cause", ""),
    e(9, "Oct 1", "Down Syndrome Awareness Month", "Global", "Health", ""),
    e(9, "Oct 1", "Emotional Wellness Month", "Global", "Health", ""),
    e(9, "Oct 1", "Global Diversity Awareness Month", "Global", "Cause", ""),
    e(9, "Oct 1", "Italian-American Heritage Month", "Global", "Cultural", ""),
    e(9, "Oct 1", "LGBTQ+ History Month", "Global", "Cultural", ""),
    e(9, "Oct 1", "National Book Month", "Global", "Special Interest", ""),
    e(9, "Oct 1", "National Bullying Prevention Month", "Global", "Cause", ""),
    e(9, "Oct 1", "National Dessert Month", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "National Pizza Month", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "National Pasta Month", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "National Pet Wellness Month", "Global", "Animal", ""),
    e(9, "Oct 1", "Vegetarian Month", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "International Coffee Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "World Vegetarian Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "International Day of Older Persons", "Global", "Cause", ""),
    e(9, "Oct 1", "National Homemade Cookie Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 1", "National Hair Day", "Global", "Fun", ""),
    e(9, "Oct 1", "China National Day", "Global", "Cultural", ""),
    e(9, "Oct 2", "International Day of Non-Violence", "Global", "Cause", ""),
    e(9, "Oct 2", "National Custodian Day", "Global", "Appreciation", ""),
    e(9, "Oct 2", "World Farm Animals Day", "Global", "Animal", ""),
    e(9, "Oct 2", "National Name Your Car Day", "Global", "Fun", ""),
    e(9, "Oct 3", "National Boyfriend Day", "Global", "Relationship", ""),
    e(9, "Oct 3", "National Techies Day", "Global", "Special Interest", ""),
    e(9, "Oct 3", "World Smile Day", "Global", "Special Interest", ""),
    e(9, "Oct 3", "Mean Girls Day", "Global", "Arts & Entertainment", ""),
    e(9, "Oct 4", "World Animal Day", "Global", "Animal", ""),
    e(9, "Oct 4", "National Taco Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 4", "National Cinnamon Roll Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 4", "National Vodka Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 4", "National Golf Lovers Day", "Global", "Special Interest", ""),
    e(9, "Oct 4", "World Habitat Day", "Global", "Special Interest", ""),
    e(9, "Oct 5", "World Teachers' Day", "Global", "Appreciation", ""),
    e(9, "Oct 5", "National Do Something Nice Day", "Global", "Special Interest", ""),
    e(9, "Oct 5", "National Apple Betty Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 6", "Mad Hatter Day", "Global", "Fun", ""),
    e(9, "Oct 6", "National Noodle Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 6", "National Badger Day", "Global", "Animal", ""),
    e(9, "Oct 6", "National Plus Size Appreciation Day", "Global", "Appreciation", ""),
    e(9, "Oct 7", "National Frappe Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 7", "National Inner Beauty Day", "Global", "Cause", ""),
    e(9, "Oct 7", "World Cotton Day", "Global", "Special Interest", ""),
    e(9, "Oct 8", "National Fluffernutter Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 8", "World Sight Day", "Global", "Health", ""),
    e(9, "Oct 8", "National Pierogi Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 9", "Leif Erikson Day", "Global", "Historical", ""),
    e(9, "Oct 9", "National Pro-Life Cupcake Day", "Global", "Cause", ""),
    e(9, "Oct 9", "World Post Day", "Global", "Special Interest", ""),
    e(9, "Oct 10", "World Mental Health Day", "Global", "Health", ""),
    e(9, "Oct 10", "National Angel Food Cake Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 10", "National Cake Decorating Day", "Global", "Arts & Entertainment", ""),
    e(9, "Oct 11", "International Day of the Girl Child", "Global", "Cause", ""),
    e(9, "Oct 11", "National Coming Out Day", "Global", "Cause", ""),
    e(9, "Oct 11", "National Sausage Pizza Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 12", "Columbus Day", "Global", "Federal", ""),
    e(9, "Oct 12", "National Farmers Day", "Global", "Appreciation", ""),
    e(9, "Oct 12", "National Gumbo Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 13", "National No Bra Day", "Global", "Cause", ""),
    e(9, "Oct 13", "National Train Your Brain Day", "Global", "Special Interest", ""),
    e(9, "Oct 13", "National M&M Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 14", "National Dessert Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 14", "Be Bald and Be Free Day", "Global", "Fun", ""),
    e(9, "Oct 15", "Global Handwashing Day", "Global", "Health", ""),
    e(9, "Oct 15", "National I Love Lucy Day", "Global", "Arts & Entertainment", ""),
    e(9, "Oct 15", "National Cheese Curd Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 15", "White Cane Safety Day", "Global", "Cause", ""),
    e(9, "Oct 16", "World Food Day", "Global", "Cause", ""),
    e(9, "Oct 16", "National Boss's Day", "Global", "Appreciation", ""),
    e(9, "Oct 16", "National Dictionary Day", "Global", "Special Interest", ""),
    e(9, "Oct 16", "National Liqueur Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 17", "International Day for the Eradication of Poverty", "Global", "Cause", ""),
    e(9, "Oct 17", "National Pasta Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 17", "Sweetest Day", "Global", "Relationship", ""),
    e(9, "Oct 18", "National Chocolate Cupcake Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 18", "National No Beard Day", "Global", "Fun", ""),
    e(9, "Oct 19", "National Seafood Bisque Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 19", "Evaluate Your Life Day", "Global", "Health", ""),
    e(9, "Oct 20", "National Youth Confidence Day", "Global", "Cause", ""),
    e(9, "Oct 20", "World Statistics Day", "Global", "Special Interest", ""),
    e(9, "Oct 20", "International Sloth Day", "Global", "Animal", ""),
    e(9, "Oct 21", "National Reptile Awareness Day", "Global", "Animal", ""),
    e(9, "Oct 21", "National Pumpkin Cheesecake Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 22", "National Nut Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 22", "National Color Day", "Global", "Special Interest", ""),
    e(9, "Oct 23", "National Boston Cream Pie Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 23", "National Croc Day", "Global", "Fashion", ""),
    e(9, "Oct 24", "United Nations Day", "Global", "Cause", ""),
    e(9, "Oct 24", "National Bologna Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 25", "World Pasta Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 25", "National Greasy Foods Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 26", "National Pumpkin Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 26", "National Mincemeat Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 27", "National Black Cat Day", "Global", "Animal", ""),
    e(9, "Oct 27", "National American Beer Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 28", "National Chocolate Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 28", "National First Responders Day", "Global", "Appreciation", ""),
    e(9, "Oct 28", "International Animation Day", "Global", "Arts & Entertainment", ""),
    e(9, "Oct 29", "National Cat Day", "Global", "Animal", ""),
    e(9, "Oct 29", "World Stroke Day", "Global", "Health", ""),
    e(9, "Oct 29", "National Oatmeal Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 30", "National Candy Corn Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 30", "National Publicist Day", "Global", "Career", ""),
    e(9, "Oct 31", "Halloween", "Global", "Holiday", ""),
    e(9, "Oct 31", "National Caramel Apple Day", "Global", "Food & Beverage", ""),
    e(9, "Oct 31", "National Magic Day", "Global", "Arts & Entertainment", ""),
    e(9, "Oct 31", "National Knock-Knock Joke Day", "Global", "Fun", ""),

    // --- NOVEMBER ---
    e(10, "Nov 1", "Movember", "Global", "Health", ""),
    e(10, "Nov 1", "No-Shave November", "Global", "Health", ""),
    e(10, "Nov 1", "National Novel Writing Month (NaNoWriMo)", "Global", "Arts & Entertainment", ""),
    e(10, "Nov 1", "National Native American Heritage Month", "Global", "Cultural", ""),
    e(10, "Nov 1", "National Adoption Month", "Global", "Cause", ""),
    e(10, "Nov 1", "Epilepsy Awareness Month", "Global", "Health", ""),
    e(10, "Nov 1", "National Peanut Butter Lovers Month", "Global", "Food & Beverage", ""),
    e(10, "Nov 1", "World Vegan Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 1", "National Diabetes Month", "Global", "Health", ""),
    e(10, "Nov 1", "National Alzheimer's Disease Awareness Month", "Global", "Health", ""),
    e(10, "Nov 1", "National Pomegranate Month", "Global", "Food & Beverage", ""),
    e(10, "Nov 1", "World Vegan Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 1", "National Authors Day", "Global", "Arts & Entertainment", ""),
    e(10, "Nov 1", "National Cook For Your Pets Day", "Global", "Animal", ""),
    e(10, "Nov 1", "All Saints' Day", "Global", "Religious", ""),
    e(10, "Nov 1", "National Cinnamon Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 2", "Day of the Dead (Dia de los Muertos)", "Global", "Cultural", ""),
    e(10, "Nov 2", "All Souls' Day", "Global", "Religious", ""),
    e(10, "Nov 2", "National Deviled Egg Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 3", "National Sandwich Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 3", "National Housewife's Day", "Global", "Relationship", ""),
    e(10, "Nov 3", "National Cliché Day", "Global", "Fun", ""),
    e(10, "Nov 4", "National Candy Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 4", "King Tut Day", "Global", "Historical", ""),
    e(10, "Nov 4", "National Chicken Lady Day", "Global", "Appreciation", ""),
    e(10, "Nov 5", "Guy Fawkes Day", "Global", "Historical", ""),
    e(10, "Nov 5", "National Redhead Day (Love Your Red Hair Day)", "Global", "Appreciation", ""),
    e(10, "Nov 5", "National Doughnut Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 6", "National Nachos Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 6", "Saxophone Day", "Global", "Arts & Entertainment", ""),
    e(10, "Nov 7", "National Bittersweet Chocolate with Almonds Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 7", "National Canine Lymphoma Awareness Day", "Global", "Animal", ""),
    e(10, "Nov 8", "National STEM/STEAM Day", "Global", "Education", ""),
    e(10, "Nov 8", "National Cappuccino Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 8", "National Parents as Teachers Day", "Global", "Appreciation", ""),
    e(10, "Nov 9", "World Freedom Day", "Global", "Historical", ""),
    e(10, "Nov 9", "National Scrapple Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 9", "Go to an Art Museum Today", "Global", "Arts & Entertainment", ""),
    e(10, "Nov 10", "Marine Corps Birthday", "Global", "Federal", ""),
    e(10, "Nov 10", "National Vanilla Cupcake Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 10", "World Science Day for Peace and Development", "Global", "Science", ""),
    e(10, "Nov 11", "Veterans Day", "Global", "Federal", ""),
    e(10, "Nov 11", "Remembrance Day", "Global", "Historical", ""),
    e(10, "Nov 11", "Singles' Day", "Global", "Cultural", ""),
    e(10, "Nov 11", "National Sundae Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 12", "National Pizza with the Works Except Anchovies Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 12", "National French Dip Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 12", "World Pneumonia Day", "Global", "Health", ""),
    e(10, "Nov 13", "World Kindness Day", "Global", "Cause", ""),
    e(10, "Nov 13", "National Indian Pudding Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 14", "World Diabetes Day", "Global", "Health", ""),
    e(10, "Nov 14", "National Pickle Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 14", "National Spicy Guacamole Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 15", "National Philanthropy Day", "Global", "Cause", ""),
    e(10, "Nov 15", "National Clean Out Your Refrigerator Day", "Global", "Lifestyle", ""),
    e(10, "Nov 15", "National Bundt (Pan) Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 15", "America Recycles Day", "Global", "Environment", ""),
    e(10, "Nov 16", "International Day for Tolerance", "Global", "Cause", ""),
    e(10, "Nov 16", "National Fast Food Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 16", "National Button Day", "Global", "Special Interest", ""),
    e(10, "Nov 17", "National Take A Hike Day", "Global", "Health", ""),
    e(10, "Nov 17", "National Baklava Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 17", "World Prematurity Day", "Global", "Health", ""),
    e(10, "Nov 18", "Mickey Mouse Birthday", "Global", "Arts & Entertainment", ""),
    e(10, "Nov 18", "National Princess Day", "Global", "Fun", ""),
    e(10, "Nov 18", "National Apple Cider Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 19", "International Men's Day", "Global", "Cause", ""),
    e(10, "Nov 19", "World Toilet Day", "Global", "Cause", ""),
    e(10, "Nov 19", "National Play Monopoly Day", "Global", "Games", ""),
    e(10, "Nov 19", "Women's Entrepreneurship Day", "Global", "Business", ""),
    e(10, "Nov 20", "Universal Children's Day", "Global", "Cause", ""),
    e(10, "Nov 20", "Transgender Day of Remembrance", "Global", "Cause", ""),
    e(10, "Nov 20", "National Peanut Butter Fudge Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 21", "World Television Day", "Global", "Technology", ""),
    e(10, "Nov 21", "National Gingerbread Cookie Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 21", "National Stuffing Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 22", "National Cranberry Relish Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 22", "Go For a Ride Day", "Global", "Fun", ""),
    e(10, "Nov 23", "National Espresso Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 23", "National Cashew Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 23", "Fibonacci Day", "Global", "Science", ""),
    e(10, "Nov 24", "National Sardines Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 24", "Celebrate Your Unique Talent Day", "Global", "Lifestyle", ""),
    e(10, "Nov 25", "International Day for the Elimination of Violence Against Women", "Global", "Cause", ""),
    e(10, "Nov 25", "National Parfait Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 26", "Thanksgiving", "Global", "Holiday", ""),
    e(10, "Nov 26", "National Cake Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 27", "Black Friday", "Global", "Business", ""),
    e(10, "Nov 27", "Native American Heritage Day", "Global", "Cultural", ""),
    e(10, "Nov 27", "National Bavarian Cream Pie Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 28", "Small Business Saturday", "Global", "Business", ""),
    e(10, "Nov 28", "National French Toast Day", "Global", "Food & Beverage", ""),
    e(10, "Nov 29", "Electronic Greetings Day", "Global", "Technology", ""),
    e(10, "Nov 29", "National Square Dance Day", "Global", "Arts & Entertainment", ""),
    e(10, "Nov 30", "Cyber Monday", "Global", "Business", ""),
    e(10, "Nov 30", "Computer Security Day", "Global", "Technology", ""),
    e(10, "Nov 30", "National Mason Jar Day", "Global", "Special Interest", ""),
    e(10, "Nov 30", "National Mousse Day", "Global", "Food & Beverage", ""),

    // --- DESEMBER ---
    e(11, "Dec 1", "Universal Human Rights Month", "Global", "Cause", ""),
    e(11, "Dec 1", "AIDS Awareness Month", "Global", "Health", ""),
    e(11, "Dec 1", "National Tie Month", "Global", "Fashion", ""),
    e(11, "Dec 1", "Operation Santa Paws", "Global", "Animal", ""),
    e(11, "Dec 1", "World AIDS Day", "Global", "Health", ""),
    e(11, "Dec 1", "Rosa Parks Day", "Global", "Historical", ""),
    e(11, "Dec 1", "National Eat a Red Apple Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 2", "National Mutt Day", "Global", "Animal", ""),
    e(11, "Dec 2", "Special Education Day", "Global", "Education", ""),
    e(11, "Dec 2", "National Fritters Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 3", "International Day of Persons with Disabilities", "Global", "Cause", ""),
    e(11, "Dec 3", "National Peppermint Latte Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 3", "National Roof Over Your Head Day", "Global", "Cause", ""),
    e(11, "Dec 4", "National Cookie Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 4", "Santa's List Day", "Global", "Fun", ""),
    e(11, "Dec 4", "National Sock Day", "Global", "Fashion", ""),
    e(11, "Dec 5", "International Volunteer Day", "Global", "Cause", ""),
    e(11, "Dec 5", "Repeal Day", "Global", "Historical", ""),
    e(11, "Dec 5", "National Ninja Day", "Global", "Fun", ""),
    e(11, "Dec 6", "St. Nicholas Day", "Global", "Cultural", ""),
    e(11, "Dec 6", "National Microwave Oven Day", "Global", "Technology", ""),
    e(11, "Dec 6", "National Gazpacho Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 7", "Pearl Harbor Remembrance Day", "Global", "Historical", ""),
    e(11, "Dec 7", "National Cotton Candy Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 8", "National Brownie Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 8", "Pretend to Be a Time Traveler Day", "Global", "Fun", ""),
    e(11, "Dec 9", "National Pastry Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 9", "Christmas Card Day", "Global", "Relationship", ""),
    e(11, "Dec 10", "Human Rights Day", "Global", "Cause", ""),
    e(11, "Dec 10", "Nobel Prize Day", "Global", "Historical", ""),
    e(11, "Dec 10", "National Lager Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 11", "International Mountain Day", "Global", "Environment", ""),
    e(11, "Dec 11", "National App Day", "Global", "Technology", ""),
    e(11, "Dec 12", "Poinsettia Day", "Global", "Nature", ""),
    e(11, "Dec 12", "Gingerbread House Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 13", "National Cocoa Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 13", "National Violin Day", "Global", "Arts & Entertainment", ""),
    e(11, "Dec 13", "National Day of the Horse", "Global", "Animal", ""),
    e(11, "Dec 14", "Monkey Day", "Global", "Animal", ""),
    e(11, "Dec 14", "National Bouillabaisse Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 15", "National Cupcake Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 15", "Bill of Rights Day", "Global", "Historical", ""),
    e(11, "Dec 15", "International Tea Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 16", "National Chocolate-Covered Anything Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 17", "Wright Brothers Day", "Global", "Historical", ""),
    e(11, "Dec 17", "National Maple Syrup Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 18", "International Migrants Day", "Global", "Cause", ""),
    e(11, "Dec 18", "Answer The Telephone Like Buddy The Elf Day", "Global", "Fun", ""),
    e(11, "Dec 19", "National Hard Candy Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 19", "National Emo Day", "Global", "Arts & Entertainment", ""),
    e(11, "Dec 20", "National Sangria Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 20", "Go Caroling Day", "Global", "Arts & Entertainment", ""),
    e(11, "Dec 21", "Winter Solstice", "Global", "Nature", ""),
    e(11, "Dec 21", "National Crossword Puzzle Day", "Global", "Games", ""),
    e(11, "Dec 21", "National Homeless Persons' Remembrance Day", "Global", "Cause", ""),
    e(11, "Dec 22", "National Date Nut Bread Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 23", "Festivus", "Global", "Fun", ""),
    e(11, "Dec 23", "National Roots Day", "Global", "Relationship", ""),
    e(11, "Dec 24", "Christmas Eve", "Global", "Holiday", ""),
    e(11, "Dec 24", "National Eggnog Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 25", "Christmas Day", "Global", "Holiday", ""),
    e(11, "Dec 25", "National Pumpkin Pie Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 26", "Boxing Day", "Global", "Holiday", ""),
    e(11, "Dec 26", "Kwanzaa (Starts)", "Global", "Cultural", ""),
    e(11, "Dec 26", "National Candy Cane Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 26", "National Thank You Note Day", "Global", "Relationship", ""),
    e(11, "Dec 27", "National Fruitcake Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 27", "Visit the Zoo Day", "Global", "Animal", ""),
    e(11, "Dec 28", "National Card Playing Day", "Global", "Games", ""),
    e(11, "Dec 28", "National Shortbread Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 29", "Tick Tock Day", "Global", "Fun", ""),
    e(11, "Dec 29", "National Pepper Pot Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 30", "National Bacon Day", "Global", "Food & Beverage", ""),
    e(11, "Dec 30", "Bicarbonate of Soda Day", "Global", "Special Interest", ""),
    e(11, "Dec 31", "New Year's Eve", "Global", "Holiday", ""),
    e(11, "Dec 31", "National Champagne Day", "Global", "Food & Beverage", ""),
  ];
};

const getFullEvents = (year) => {
  const manualEvents = generateEvents(year);
  const filledEvents = [...manualEvents];
  
  const genericEvents = [
    {n: "Local Market Day", t: "Lifestyle", d: "Pasar lokal komunitas."},
    {n: "Community Meetup", t: "Organization", d: "Pertemuan warga setempat."},
    {n: "Park Run", t: "Sports", d: "Lari pagi di taman kota."},
    {n: "Book Club", t: "Arts", d: "Diskusi buku bulanan."},
    {n: "Cooking Class", t: "Lifestyle", d: "Kelas masak bersama."},
    {n: "Yoga Session", t: "Lifestyle", d: "Latihan yoga outdoor."},
    {n: "Live Music", t: "Music", d: "Pertunjukan musik live."},
    {n: "Art Exhibition", t: "Arts", d: "Pameran seni lokal."},
    {n: "Tech Talk", t: "Technology", d: "Diskusi dan seminar IT."},
    {n: "Charity Drive", t: "Organization", d: "Penggalangan dana amal."},
    {n: "Movie Night", t: "Arts", d: "Nonton film bareng komunitas."},
    {n: "Gaming Tournament", t: "Sports", d: "Kompetisi e-sports lokal."},
    {n: "Photography Walk", t: "Arts", d: "Hunting foto bersama."},
    {n: "Meditation Hour", t: "Lifestyle", d: "Sesi relaksasi dan meditasi."},
    {n: "Cycling Group", t: "Sports", d: "Bersepeda keliling kota."},
    {n: "Language Exchange", t: "Cultural", d: "Pertukaran budaya dan bahasa."},
    {n: "Garden Workshop", t: "Lifestyle", d: "Tips berkebun urban."},
    {n: "Stargazing", t: "Seasonal", d: "Melihat rasi bintang."},
    {n: "Food Tasting", t: "Lifestyle", d: "Festival kuliner lokal."},
    {n: "Dance Practice", t: "Arts", d: "Sesi latihan tari terbuka."}
  ];

  let idCounter = 2000;
  const monthsArr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  for (let m = 0; m < 12; m++) {
    const eventsInMonth = manualEvents.filter(e => e.month === m).length;
    const needed = 100 - eventsInMonth; 
    if (needed > 0) {
      for (let i = 0; i < needed; i++) {
        const seedForDay = m * 1000 + i;
        const seedForEvent = m * 1000 + i + 999;
        
        const pseudoRandomDay = (Math.floor(Math.abs(Math.sin(seedForDay) * 10000)) % 28) + 1;
        const eventIndex = Math.floor(Math.abs(Math.sin(seedForEvent) * 10000)) % genericEvents.length;
        
        const randomEvent = genericEvents[eventIndex];
        
        filledEvents.push({
          id: idCounter++,
          month: m,
          date: `${monthsArr[m]} ${pseudoRandomDay}, ${year}`,
          name: randomEvent.n,
          country: "Local",
          type: randomEvent.t,
          desc: randomEvent.d
        });
      }
    }
  }
  
  return filledEvents.sort((a, b) => {
    if (a.month !== b.month) return a.month - b.month;
    const matchA = a.date.match(/\d+/);
    const matchB = b.date.match(/\d+/);
    const dayA = matchA ? parseInt(matchA[0], 10) : 0;
    const dayB = matchB ? parseInt(matchB[0], 10) : 0;
    return dayA - dayB;
  });
};

const months = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const categories = ["Semua", "Cultural", "National", "International", "Religious", "Seasonal", "Lifestyle", "Sports", "Organization", "Arts", "Music", "Regional", "Technology", "Educational", "Science", "History"];

const getCategoryIcon = (type) => {
  const sizeClass = "w-4 h-4";
  switch(type) {
    case 'Organization': return <Building2 className={sizeClass} />;
    case 'Lifestyle': return <ShoppingBag className={sizeClass} />;
    case 'Sports': return <Trophy className={sizeClass} />;
    case 'Music': return <Music className={sizeClass} />;
    case 'Arts': return <Palette className={sizeClass} />;
    case 'Seasonal': return <Leaf className={sizeClass} />;
    case 'International': return <Globe className={sizeClass} />;
    case 'Regional': return <Map className={sizeClass} />;
    case 'Religious': return <Smile className={sizeClass} />;
    case 'National': return <Flag className={sizeClass} />;
    case 'Educational': return <BookOpen className={sizeClass} />;
    case 'Science': case 'Technology': return <Microscope className={sizeClass} />;
    case 'History': return <Building2 className={sizeClass} />;
    default: return <PartyPopper className={sizeClass} />;
  }
};

const getSeasonIcon = (monthIndex) => {
  if (monthIndex >= 2 && monthIndex <= 4) return <Leaf className="w-5 h-5 text-green-500" />;
  if (monthIndex >= 5 && monthIndex <= 7) return <Sun className="w-5 h-5 text-amber-500" />;
  if (monthIndex >= 8 && monthIndex <= 10) return <CloudRain className="w-5 h-5 text-blue-400" />;
  return <Snowflake className="w-5 h-5 text-cyan-400" />;
};

const getUploadDeadline = (eventMonthIndex) => {
  const targetMonth1 = (eventMonthIndex - 3 + 12) % 12; 
  const targetMonth2 = (eventMonthIndex - 2 + 12) % 12; 
  return `${months[targetMonth1]} - ${months[targetMonth2]}`;
};

const getFallbackVisualIdeas = (type, name) => {
  let subject = name.replace(/\b(World|International|National|Global|Day|Hari|Sedunia|Intl|Awareness|Festival|Eve)\b/gi, '').trim();
  if (!subject || subject.length < 3) subject = name;

  return [
    `Minimalist concept of ${subject}`,
    `Aesthetic flatlay of ${subject}`,
    `Natural portrait of ${subject}`,
    `Copy space with ${subject} theme`,
    `Close-up detail of ${subject}`,
    `Bright colored ${subject}`,
    `Human interaction with ${subject}`,
    `Dramatic silhouette of ${subject}`,
    `Outdoor activity for ${subject}`,
    `Macro texture of ${subject}`
  ];
};

const hoverColorsList = [
  { badge: 'group-hover:bg-red-500 group-hover:border-red-500', card: 'hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-200 dark:hover:border-red-800' },
  { badge: 'group-hover:bg-orange-500 group-hover:border-orange-500', card: 'hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-200 dark:hover:border-orange-800' },
  { badge: 'group-hover:bg-amber-500 group-hover:border-amber-500', card: 'hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:border-amber-200 dark:hover:border-amber-800' },
  { badge: 'group-hover:bg-green-500 group-hover:border-green-500', card: 'hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-200 dark:hover:border-green-800' },
  { badge: 'group-hover:bg-emerald-500 group-hover:border-emerald-500', card: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:border-emerald-200 dark:hover:border-emerald-800' },
  { badge: 'group-hover:bg-teal-500 group-hover:border-teal-500', card: 'hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:border-teal-200 dark:hover:border-teal-800' },
  { badge: 'group-hover:bg-cyan-500 group-hover:border-cyan-500', card: 'hover:bg-cyan-50 dark:hover:bg-cyan-900/20 hover:border-cyan-200 dark:hover:border-cyan-800' },
  { badge: 'group-hover:bg-blue-500 group-hover:border-blue-500', card: 'hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-800' },
  { badge: 'group-hover:bg-indigo-500 group-hover:border-indigo-500', card: 'hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:border-indigo-200 dark:hover:border-indigo-800' },
  { badge: 'group-hover:bg-violet-500 group-hover:border-violet-500', card: 'hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:border-violet-200 dark:hover:border-violet-800' },
  { badge: 'group-hover:bg-purple-500 group-hover:border-purple-500', card: 'hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-200 dark:hover:border-purple-800' },
  { badge: 'group-hover:bg-fuchsia-500 group-hover:border-fuchsia-500', card: 'hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/20 hover:border-fuchsia-200 dark:hover:border-fuchsia-800' },
  { badge: 'group-hover:bg-pink-500 group-hover:border-pink-500', card: 'hover:bg-pink-50 dark:hover:bg-pink-900/20 hover:border-pink-200 dark:hover:border-pink-800' },
  { badge: 'group-hover:bg-rose-500 group-hover:border-rose-500', card: 'hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:border-rose-200 dark:hover:border-rose-800' }
];

const monthActiveColors = [
  'bg-blue-600 text-white',      // Jan
  'bg-pink-500 text-white',      // Feb
  'bg-emerald-500 text-white',   // Mar
  'bg-orange-500 text-white',    // Apr
  'bg-red-500 text-white',       // Mei
  'bg-yellow-500 text-black',    // Jun
  'bg-cyan-500 text-white',      // Jul
  'bg-amber-600 text-white',     // Agu
  'bg-indigo-500 text-white',    // Sep
  'bg-purple-600 text-white',    // Okt
  'bg-teal-600 text-white',      // Nov
  'bg-slate-700 text-white'      // Des
];

const MonthCalendarGrid = ({ year, monthIndex, events, isDarkMode, onDayClick, pinnedEvents = [] }) => {
  // Daftar mapping warna tĩnh agar sinkron dengan daftar acara di bawah
  const staticColorsList = [
    { bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-800 dark:text-red-300', border: 'border-red-300 dark:border-red-700/50', icon: 'text-red-500 fill-red-500' },
    { bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-800 dark:text-orange-300', border: 'border-orange-300 dark:border-orange-700/50', icon: 'text-orange-500 fill-orange-500' },
    { bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-800 dark:text-amber-300', border: 'border-amber-300 dark:border-amber-700/50', icon: 'text-amber-500 fill-amber-500' },
    { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-800 dark:text-green-300', border: 'border-green-300 dark:border-green-700/50', icon: 'text-green-500 fill-green-500' },
    { bg: 'bg-emerald-100 dark:bg-emerald-900/40', text: 'text-emerald-800 dark:text-emerald-300', border: 'border-emerald-300 dark:border-emerald-700/50', icon: 'text-emerald-500 fill-emerald-500' },
    { bg: 'bg-teal-100 dark:bg-teal-900/40', text: 'text-teal-800 dark:text-teal-300', border: 'border-teal-300 dark:border-teal-700/50', icon: 'text-teal-500 fill-teal-500' },
    { bg: 'bg-cyan-100 dark:bg-cyan-900/40', text: 'text-cyan-800 dark:text-cyan-300', border: 'border-cyan-300 dark:border-cyan-700/50', icon: 'text-cyan-500 fill-cyan-500' },
    { bg: 'bg-blue-100 dark:bg-blue-900/40', text: 'text-blue-800 dark:text-blue-300', border: 'border-blue-300 dark:border-blue-700/50', icon: 'text-blue-500 fill-blue-500' },
    { bg: 'bg-indigo-100 dark:bg-indigo-900/40', text: 'text-indigo-800 dark:text-indigo-300', border: 'border-indigo-300 dark:border-indigo-700/50', icon: 'text-indigo-500 fill-indigo-500' },
    { bg: 'bg-violet-100 dark:bg-violet-900/40', text: 'text-violet-800 dark:text-violet-300', border: 'border-violet-300 dark:border-violet-700/50', icon: 'text-violet-500 fill-violet-500' },
    { bg: 'bg-purple-100 dark:bg-purple-900/40', text: 'text-purple-800 dark:text-purple-300', border: 'border-purple-300 dark:border-purple-700/50', icon: 'text-purple-500 fill-purple-500' },
    { bg: 'bg-fuchsia-100 dark:bg-fuchsia-900/40', text: 'text-fuchsia-800 dark:text-fuchsia-300', border: 'border-fuchsia-300 dark:border-fuchsia-700/50', icon: 'text-fuchsia-500 fill-fuchsia-500' },
    { bg: 'bg-pink-100 dark:bg-pink-900/40', text: 'text-pink-800 dark:text-pink-300', border: 'border-pink-300 dark:border-pink-700/50', icon: 'text-pink-500 fill-pink-500' },
    { bg: 'bg-rose-100 dark:bg-rose-900/40', text: 'text-rose-800 dark:text-rose-300', border: 'border-rose-300 dark:border-rose-700/50', icon: 'text-rose-500 fill-rose-500' }
  ];

  // Hitung jumlah hari dalam bulan tersebut
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Set Senin sbg hari pertama
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  return (
    <div className={`w-full mb-8 mx-auto p-5 rounded-3xl border transition-all ${
      isDarkMode 
        ? 'bg-slate-900/80 border-slate-800 shadow-xl shadow-black/20' 
        : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'
    }`}>
      {/* Header Hari */}
      <div className="grid grid-cols-7 gap-2 sm:gap-4 mb-2">
        {weekDays.map(day => (
          <div key={day} className={`text-center text-[10px] font-bold tracking-widest uppercase ${
            isDarkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            {day}
          </div>
        ))}
      </div>

      {/* Grid Tanggal */}
      <div className="grid grid-cols-7 gap-2 sm:gap-4">
        {/* Kolom kosong sebelum tanggal 1 */}
        {Array.from({ length: startingDay }).map((_, i) => (
          <div key={`empty-${i}`} className="h-10 sm:h-12"></div>
        ))}
        
        {days.map(day => {
          // Cari acara di tanggal ini
          const eventsOnThisDay = events.filter(e => parseInt(e.date.match(/\d+/)?.[0] || '0', 10) === day);
          const hasEvents = eventsOnThisDay.length > 0;
          
          // Cari acara yang di-pin di tanggal ini
          const pinnedEventsOnThisDay = eventsOnThisDay.filter(e => pinnedEvents.includes(e.id));
          const hasPinnedEvent = pinnedEventsOnThisDay.length > 0;
          const firstPinnedEvent = hasPinnedEvent ? pinnedEventsOnThisDay[0] : null;
          
          const isWeekend = (startingDay + day - 1) % 7 >= 5;
          
          // Penentuan Gaya (Styling)
          let buttonClasses = `relative flex items-center justify-center h-10 sm:h-12 w-full rounded-lg text-sm sm:text-base transition-all duration-200 group `;
          let textClasses = '';
          let iconClasses = '';

          if (hasEvents) {
            if (hasPinnedEvent) {
              // Jika di-pin: Samakan warnanya dengan lencana acara tersebut
              const colorIndex = firstPinnedEvent.id % 14; 
              const colorSet = staticColorsList[colorIndex];
              buttonClasses += `${colorSet.bg} ${colorSet.border} border hover:opacity-80 shadow-sm cursor-pointer `;
              textClasses = `${colorSet.text} font-bold`;
              iconClasses = `${colorSet.icon} transition-transform group-hover:scale-110`;
            } else {
              // Jika normal (ada acara tapi tidak di-pin)
              buttonClasses += isDarkMode 
                ? 'bg-slate-800/80 hover:bg-indigo-600 hover:shadow-md cursor-pointer '
                : 'bg-indigo-50 hover:bg-indigo-500 hover:shadow-md cursor-pointer ';
              textClasses = isWeekend 
                ? (isDarkMode ? 'text-red-400 group-hover:text-white font-bold' : 'text-red-600 group-hover:text-white font-bold')
                : (isDarkMode ? 'text-slate-200 group-hover:text-white font-bold' : 'text-indigo-900 group-hover:text-white font-bold');
            }
          } else {
            // Jika kosong
            buttonClasses += isDarkMode ? 'cursor-not-allowed ' : 'cursor-not-allowed ';
            textClasses = isDarkMode ? 'text-slate-600/50' : 'text-slate-300';
          }
          
          return (
            <button
              key={day}
              onClick={() => hasEvents && onDayClick(monthIndex, day)}
              disabled={!hasEvents}
              className={buttonClasses}
              title={hasEvents ? `Lihat acara tanggal ${day}` : `Kosong`}
            >
              {/* Bungkus Flex menyamping agar Pin berada di sebelah angka */}
              <div className="flex items-center gap-1.5 z-10">
                <span className={`${textClasses} transition-colors`}>{day}</span>
                
                {/* Indikator PIN (Sebelah kanan angka) */}
                {hasPinnedEvent && (
                  <Pin className={`w-3.5 h-3.5 ${iconClasses}`} />
                )}
              </div>
              
              {/* Indikator Titik Biasa (Di bawah angka, hanya jika tidak di-pin) */}
              {hasEvents && !hasPinnedEvent && (
                <div className={`absolute bottom-1.5 sm:bottom-2 w-1.5 h-1.5 rounded-full transition-colors ${
                  isDarkMode ? 'bg-indigo-400 group-hover:bg-white' : 'bg-indigo-500 group-hover:bg-white'
                }`}></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const EventList = ({ events, isDarkMode, pinnedEvents, onTogglePin }) => {
  const [copiedId, setCopiedId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [geminiData, setGeminiData] = useState({});

  const handleCopy = (text, id) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
    document.body.removeChild(textArea);
  };

  const fetchAI = async (event) => {
    setGeminiData(prev => ({ ...prev, [event.id]: { loading: true } }));
    
    const apiKey = "";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const prompt = `Anda adalah seorang pakar/kontributor microstock profesional. 
    Saya memiliki acara bernama: "${event.name}" dengan kategori: ${event.type}.
    
    PENTING! Berikan respons HANYA dalam format JSON Murni berikut:
    {
      "visualIdeas": ["idea 1", "idea 2", "idea 3", "idea 4", "idea 5", "idea 6", "idea 7", "idea 8", "idea 9", "idea 10"],
      "keywords": ["word1", "word2", "word3", "word4", "word5", "word6", "word7", "word8", "word9", "word10"],
      "demandScore": "High / Medium / Low / Niche",
      "bestFormat": "Photo / Vector / Video / Mix"
    }

    ATURAN KETAT:
    1. visualIdeas: Harus berisi TEPAT 10 ide visual SANGAT RINGKAS (Maksimal 3-5 kata per ide). WAJIB menggunakan Bahasa Inggris (English).
    2. keywords: WAJIB berjumlah TEPAT 10 KATA KUNCI (Gunakan Bahasa Inggris). WAJIB 1 KATA per item.
    3. demandScore: Prediksi potensi penjualan. Pilih salah satu: "High", "Medium", "Low", atau "Niche".
    4. bestFormat: Format aset terbaik yang paling mungkin laku (Contoh: "Photo & Vector", "Video Only", dll).`;

    const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json"
        }
    };

    let retries = 5;
    let delay = 1000;
    let successData = null;

    while (retries > 0) {
        try {
            const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
            if (!res.ok) throw new Error("API Error");
            const resData = await res.json();
            const text = resData.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (text) {
                const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
                successData = JSON.parse(cleanText);
                break;
            }
        } catch (e) {
            retries--;
            if (retries === 0) break;
            await new Promise(r => setTimeout(r, delay));
            delay *= 2;
        }
    }

    if (successData && successData.visualIdeas && successData.keywords) {
        const cleanKeywords = successData.keywords
            .map(k => String(k).trim().split(/[\s-]+/)[0].toLowerCase())
            .filter(k => k.length > 2)
            .slice(0, 10);
        
        const backups = ['celebration', 'event', 'holiday', 'design', 'vector', 'stock', 'background', 'concept', 'party', 'day'];
        let idx = 0;
        while(cleanKeywords.length < 10) {
            if(!cleanKeywords.includes(backups[idx])) cleanKeywords.push(backups[idx]);
            idx++;
        }

        setGeminiData(prev => ({
            ...prev,
            [event.id]: { 
              loading: false, 
              error: false,
              data: { 
                visualIdeas: successData.visualIdeas.slice(0, 10), 
                keywords: cleanKeywords,
                demandScore: successData.demandScore || "Medium",
                bestFormat: successData.bestFormat || "Photo & Vector"
              } 
            }
        }));
    } else {
        const fallbackKw = [event.name.split(' ')[0], 'event', 'stock', 'concept', 'day', 'celebrate', 'design', 'holiday', 'theme', 'background']
                          .map(k => k.toLowerCase()).slice(0,10);
                          
        setGeminiData(prev => ({ 
          ...prev, 
          [event.id]: { 
            loading: false, 
            error: true, 
            data: { 
              visualIdeas: getFallbackVisualIdeas(event.type, event.name), 
              keywords: fallbackKw,
              demandScore: "Medium",
              bestFormat: "Photo & Vector"
            } 
          } 
        }));
    }
  };

  const toggleExpand = (event) => {
    if (expandedId === event.id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(event.id);
    if (!geminiData[event.id] || geminiData[event.id].error) {
       fetchAI(event);
    }
  };

  const getDemandColor = (score) => {
    if (!score) return isDarkMode ? 'text-slate-400' : 'text-slate-500';
    const s = score.toLowerCase();
    if (s.includes('high')) return 'text-red-500 dark:text-red-400';
    if (s.includes('medium')) return 'text-amber-500 dark:text-amber-400';
    if (s.includes('niche')) return 'text-purple-500 dark:text-purple-400';
    return 'text-blue-500 dark:text-blue-400';
  };

  const renderedDays = new Set();

  return (
    <div className="columns-1 md:columns-2 gap-6">
      {events.map((event) => {
        const dayNum = event.date.match(/\d+/)?.[0] || '-';
        const monthStr = months[event.month].slice(0, 3);
        const colorSet = hoverColorsList[event.id % hoverColorsList.length];
        const isExpanded = expandedId === event.id;
        const aiState = geminiData[event.id];
        const isPinned = pinnedEvents.includes(event.id);
        const hasLoaded = aiState && !aiState.loading;
        const activeBadgeClass = colorSet.badge.replace(/group-hover:/g, '');
        
        let anchorId = undefined;
        if (dayNum !== '-' && !renderedDays.has(dayNum)) {
          anchorId = `month-${event.month}-day-${dayNum}`;
          renderedDays.add(dayNum);
        }

        return (
          <div 
            key={event.id} 
            id={anchorId}
            className={`group break-inside-avoid mb-4 flex flex-col p-3 rounded-2xl transition-all duration-300 border ${
              isDarkMode 
                ? `bg-slate-900/30 border-transparent ${colorSet.card} ${isPinned ? 'ring-1 ring-amber-500/50' : ''}` 
                : `bg-white border-slate-100 shadow-sm ${colorSet.card} ${isPinned ? 'ring-1 ring-amber-400' : ''}`
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className={`shrink-0 w-14 h-14 flex flex-col items-center justify-center rounded-2xl shadow-sm border transition-all duration-300 ${
                hasLoaded || isPinned
                  ? activeBadgeClass
                  : (isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-300 ' : 'bg-slate-50 border-slate-100/60 text-slate-700 ') + colorSet.badge
              }`}>
                <span className={`text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 ${hasLoaded || isPinned ? 'text-white opacity-90' : 'opacity-70 group-hover:text-white'}`}>
                  {monthStr}
                </span>
                <span className={`text-lg font-black leading-none mt-0.5 transition-colors duration-300 ${hasLoaded || isPinned ? 'text-white' : (isDarkMode ? 'text-indigo-400 group-hover:text-white' : 'text-indigo-600 group-hover:text-white')}`}>
                  {dayNum}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-bold leading-tight">
                    {event.name}
                  </h3>
                  {isPinned && <Pin className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />}
                </div>
                <p className={`text-xs mt-1 leading-snug line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {event.desc}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center ml-14 sm:ml-0 mt-[-8px] sm:mt-0">
                <div className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold flex items-center gap-1 ${
                  isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                }`}>
                  <MapPin className="w-3 h-3" />
                  <span className="truncate max-w-[80px]">{event.country}</span>
                </div>
                
                <div 
                  className={`p-1.5 rounded-lg flex items-center justify-center ${
                    isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'
                  }`}
                  title={`Kategori: ${event.type}`}
                >
                  {getCategoryIcon(event.type)}
                </div>

                <button
                  onClick={() => toggleExpand(event)}
                  className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 ${
                    isExpanded 
                      ? 'bg-indigo-100 border-indigo-200 text-indigo-600 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-400' 
                      : (isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700 hover:text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100')
                  }`}
                  title="Ide Konten Microstock (AI Generated)"
                >
                  <Lightbulb className="w-4 h-4" />
                  {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>

                <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onTogglePin(event.id)}
                    className={`p-1.5 rounded-lg border transition-all ${
                      isPinned
                        ? 'bg-amber-100 border-amber-200 text-amber-600 dark:bg-amber-900/30 dark:border-amber-800 dark:text-amber-400'
                        : (isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900')
                    }`}
                    title={isPinned ? "Hapus dari Planner" : "Simpan ke Planner"}
                  >
                    <Pin className="w-3.5 h-3.5" fill={isPinned ? "currentColor" : "none"} />
                  </button>

                  <button
                    onClick={() => handleCopy(`${event.name} - ${event.date}`, event.id)}
                    className={`p-1.5 rounded-lg border transition-all ${
                      copiedId === event.id 
                        ? 'bg-green-100 border-green-200 text-green-600 dark:bg-green-900/30 dark:border-green-800 dark:text-green-400' 
                        : (isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900')
                    }`}
                    title="Salin ke Clipboard"
                  >
                    {copiedId === event.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {isExpanded && (
              <div className={`mt-4 pt-4 border-t ${isDarkMode ? 'border-slate-800/60' : 'border-slate-200'} animate-in slide-in-from-top-2 fade-in duration-200`}>
                
                {aiState?.loading && !aiState.data && (
                  <div className={`py-6 text-center text-sm flex flex-col items-center gap-3 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <div className="w-6 h-6 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"></div>
                    Menganalisis potensi event & merancang moodboard...
                  </div>
                )}

                {aiState?.data && (
                  <>
                    {aiState.error && (
                      <div className={`text-[10px] px-2 py-1 mb-3 rounded border inline-block ${isDarkMode ? 'bg-red-900/20 border-red-800/50 text-red-400' : 'bg-red-50 border-red-200 text-red-600'}`}>
                        Masa tunggu AI habis. Menggunakan ide bawaan sistem.
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                      <div className={`px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-bold border ${isDarkMode ? 'bg-indigo-900/20 text-indigo-300 border-indigo-800/50' : 'bg-indigo-50 text-indigo-700 border-indigo-100'}`}>
                        <CalendarClock className="w-4 h-4 shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[9px] uppercase tracking-wider opacity-70">Target Upload</span>
                          <span>{getUploadDeadline(event.month)}</span>
                        </div>
                      </div>
                      
                      <div className={`px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-bold border ${isDarkMode ? 'bg-slate-800/50 border-slate-700/50' : 'bg-slate-50 border-slate-200/60'}`}>
                        <Flame className={`w-4 h-4 shrink-0 ${getDemandColor(aiState.data.demandScore)}`} />
                        <div className="flex flex-col">
                          <span className={`text-[9px] uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Demand Rating</span>
                          <span className={getDemandColor(aiState.data.demandScore)}>{aiState.data.demandScore}</span>
                        </div>
                      </div>

                      <div className={`px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-bold border ${isDarkMode ? 'bg-slate-800/50 border-slate-700/50' : 'bg-slate-50 border-slate-200/60'}`}>
                        <ImageIcon className={`w-4 h-4 shrink-0 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                        <div className="flex flex-col">
                          <span className={`text-[9px] uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Best Format</span>
                          <span className={isDarkMode ? 'text-emerald-300' : 'text-emerald-700'}>{aiState.data.bestFormat}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className={`text-xs font-bold flex items-center gap-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          <Camera className="w-3.5 h-3.5" /> 10 Visual Ideas:
                        </h4>
                        <button
                          onClick={() => handleCopy(aiState.data.visualIdeas.map(idea => `- ${idea}`).join('\n'), `all-ideas-${event.id}`)}
                          className={`text-[10px] flex items-center gap-1 px-2 py-1 rounded-md font-bold transition-all ${
                            copiedId === `all-ideas-${event.id}`
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50'
                          }`}
                        >
                          {copiedId === `all-ideas-${event.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedId === `all-ideas-${event.id}` ? 'Copied!' : 'Copy All'}
                        </button>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {aiState.data.visualIdeas.map((idea, idx) => (
                          <li key={idx} className={`group/idea flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] border transition-colors ${
                            isDarkMode ? 'bg-slate-800/50 border-slate-700/50 text-slate-300 hover:bg-slate-800' : 'bg-slate-50 border-slate-200/60 text-slate-700 hover:bg-slate-100'
                          }`}>
                            <div className="flex items-start gap-1.5 overflow-hidden">
                              <span className="text-indigo-400 font-bold opacity-50">{idx + 1}.</span>
                              <span className="truncate" title={idea}>{idea}</span>
                            </div>
                            <button
                              onClick={() => handleCopy(idea, `idea-${event.id}-${idx}`)}
                              className={`ml-2 p-1 rounded-md transition-all shrink-0 ${
                                copiedId === `idea-${event.id}-${idx}`
                                  ? 'text-green-500 bg-green-500/10 opacity-100'
                                  : 'text-slate-400 opacity-0 group-hover/idea:opacity-100 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-indigo-500'
                              }`}
                              title="Copy Visual Idea"
                            >
                              {copiedId === `idea-${event.id}-${idx}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className={`text-xs font-bold flex items-center gap-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          <Tag className="w-3.5 h-3.5" /> Microstock Keywords:
                        </h4>
                        <button
                          onClick={() => handleCopy(aiState.data.keywords.join(', '), `kw-${event.id}`)}
                          className={`text-[10px] flex items-center gap-1 px-2 py-1 rounded-md font-bold transition-all ${
                            copiedId === `kw-${event.id}`
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50'
                          }`}
                        >
                          {copiedId === `kw-${event.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedId === `kw-${event.id}` ? 'Copied!' : 'Copy All'}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {aiState.data.keywords.map((kw, idx) => (
                          <span key={idx} className={`text-[10px] px-2 py-1 rounded-md border ${
                            isDarkMode ? 'bg-indigo-900/30 border-indigo-700/50 text-indigo-300' : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                          }`}>
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}

              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default function App() {
  const currentYear = getCurrentYear();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('Semua');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showAllYear, setShowAllYear] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false); // Default hide
  const [showPlanner, setShowPlanner] = useState(false);
  const [pinnedEvents, setPinnedEvents] = useState([]);
  const [user, setUser] = useState(null);

  const [expandedMonths, setExpandedMonths] = useState([]);

  const toggleMonthExpand = (mIndex) => {
    setExpandedMonths(prev => 
      prev.includes(mIndex) ? prev.filter(m => m !== mIndex) : [...prev, mIndex]
    );
  };

  useEffect(() => {
    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    
    const plannerRef = collection(db, 'artifacts', appId, 'users', user.uid, 'planner');
    const unsubscribe = onSnapshot(
      plannerRef,
      (snapshot) => {
        const savedPins = snapshot.docs.map((doc) => parseInt(doc.id, 10));
        setPinnedEvents(savedPins);
      },
      (error) => {
        console.error("Gagal memuat planner:", error);
      }
    );
    
    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  const eventDatabase = useMemo(() => getFullEvents(currentYear), [currentYear]);

  const togglePin = async (eventId) => {
    if (!user) return;
    const docRef = doc(db, 'artifacts', appId, 'users', user.uid, 'planner', eventId.toString());
    
    if (pinnedEvents.includes(eventId)) {
      setPinnedEvents(prev => prev.filter(id => id !== eventId));
      try { await deleteDoc(docRef); } catch (error) { console.error(error); }
    } else {
      setPinnedEvents(prev => [...prev, eventId]);
      try { await setDoc(docRef, { savedAt: new Date().toISOString() }); } catch (error) { console.error(error); }
    }
  };

  const availableCountries = useMemo(() => {
    const cSet = new Set();
    eventDatabase.forEach(e => {
      if (e.country.includes('/')) {
        e.country.split('/').forEach(c => cSet.add(c.trim()));
      } else {
        cSet.add(e.country.trim());
      }
    });
    const cArray = Array.from(cSet).filter(c => c !== 'Global' && c !== 'Local' && c !== 'Local/Global');
    return ["Semua", "Global", ...cArray.sort()];
  }, [eventDatabase]);

  const filteredEvents = useMemo(() => {
    return eventDatabase
      .filter(event => {
        if (showPlanner) return pinnedEvents.includes(event.id);
        if (!showAllYear && event.month !== selectedMonth) return false;
        if (selectedCountry !== 'Semua' && !event.country.includes(selectedCountry)) return false;
        if (selectedCategory !== 'Semua' && event.type !== selectedCategory) return false;
        
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return (
            event.name.toLowerCase().includes(query) ||
            event.desc.toLowerCase().includes(query) ||
            event.type.toLowerCase().includes(query) ||
            event.country.toLowerCase().includes(query)
          );
        }
        
        return true;
      });
  }, [selectedMonth, searchQuery, selectedCountry, selectedCategory, showAllYear, showPlanner, pinnedEvents, eventDatabase]);

  const handleDayClick = (monthIndex, day) => {
    const elementId = `month-${monthIndex}-day-${day}`;
    const element = document.getElementById(elementId);
    
    if (element) {
      const yOffset = -20;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      
      element.classList.add('ring-2', 'ring-indigo-500', 'ring-offset-4');
      if (isDarkMode) element.classList.add('ring-offset-slate-950');
      
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-4', 'ring-offset-slate-950');
      }, 1500);
    }
  };

  return (
    <div className={`min-w-full min-h-screen font-sans ${isDarkMode ? 'dark' : ''}`}>
      <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        <div className="relative border-b border-slate-200/50 dark:border-slate-800/50 mb-8">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-[-50%] left-[-10%] w-[500px] h-[300px] rounded-full blur-[80px] opacity-20 ${isDarkMode ? 'bg-indigo-600' : 'bg-indigo-400'}`}></div>
          </div>
          
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-black tracking-tight uppercase">EventHub</h1>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-indigo-400' : 'bg-white border-slate-200 text-indigo-600 shadow-sm'}`}>
                    v2.0.0
                  </span>
                </div>
                <span className="text-xs font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-emerald-500">
                  MICROSTOCK CALENDAR PLANNER
                </span>
              </div>
            </div>
            
            <div className={`md:max-w-md text-sm md:text-right leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Alat cerdas untuk <span className="font-bold text-slate-800 dark:text-slate-200">Microstocker</span>. Pantau jadwal perayaan global, ketahui tenggat waktu upload, dan temukan ide visual brilian.
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pb-24">
          
          <div className={`rounded-3xl shadow-xl p-4 md:p-6 mb-8 transition-opacity duration-300 ${showPlanner ? 'opacity-50 pointer-events-none hidden' : 'block'} ${isDarkMode ? 'bg-slate-900 shadow-black/50' : 'bg-white shadow-slate-200/50'}`}>
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-grow">
                <input 
                  type="text" 
                  placeholder="Cari festival, liburan, negara..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-12 pr-4 py-4 rounded-3xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isDarkMode 
                      ? 'bg-slate-800 border-none text-white placeholder-slate-400' 
                      : 'bg-slate-50 border-none text-slate-900 placeholder-slate-400 shadow-sm'
                  }`}
                />
                <Search className={`absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`} />
              </div>

              <div className="relative flex-1 lg:w-48">
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className={`w-full px-5 py-4 rounded-3xl text-sm font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer ${
                    isDarkMode 
                      ? 'bg-slate-800 border border-slate-700 text-slate-300' 
                      : 'bg-slate-50 border border-slate-200 text-slate-700 shadow-sm'
                  }`}
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <Filter className={`absolute right-5 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-400'
                }`} />
              </div>

              {/* Action Buttons (Country Filter Removed) */}
              <div className="flex gap-4 shrink-0 justify-end ml-auto">
                
                {/* WhatsApp Community Button */}
                <a
                  href="https://chat.whatsapp.com/JsXK1fNRSFKE1bQfYlGimt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-3xl transition-all shadow-sm ${
                    isDarkMode 
                      ? 'bg-emerald-900/30 text-emerald-400 hover:bg-emerald-800 border border-emerald-800/50' 
                      : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200'
                  }`}
                  aria-label="Join WhatsApp Group"
                  title="Gabung Grup Komunitas WhatsApp"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.395-.881-.722-1.476-1.612-1.649-1.91-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                  </svg>
                </a>

                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-3xl transition-all shadow-sm ${
                    isDarkMode 
                      ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700 border border-slate-700' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                  aria-label="Toggle Theme"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 pb-6">
            <button 
              onClick={() => { setShowPlanner(!showPlanner); }}
              className={`px-5 py-2 md:px-6 md:py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                showPlanner 
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' 
                  : (isDarkMode ? 'bg-slate-900 text-amber-400 hover:bg-slate-800 border border-slate-800' : 'bg-amber-50 text-amber-600 border border-amber-100 hover:bg-amber-100')
              }`}
            >
              <Pin className="w-4 h-4" fill={showPlanner ? "currentColor" : "none"} />
              My Planner ({pinnedEvents.length})
            </button>

            <div className={`hidden sm:block w-px h-6 mx-1 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>

            <button 
              onClick={() => { setShowAllYear(true); setShowPlanner(false); }}
              className={`px-5 py-2 md:px-6 md:py-2.5 rounded-full text-sm font-bold transition-all ${
                (showAllYear && !showPlanner)
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : (isDarkMode ? 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200')
              }`}
            >
              All Year
            </button>
            
            {months.map((month, index) => (
              <button
                key={month}
                onClick={() => { setSelectedMonth(index); setShowAllYear(false); setShowPlanner(false); }}
                className={`px-4 py-2 md:px-5 md:py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                  (!showAllYear && !showPlanner && selectedMonth === index)
                    ? `${monthActiveColors[index]} shadow-md` 
                    : (isDarkMode ? 'text-slate-400 hover:bg-slate-900 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800')
                }`}
              >
                {month}
              </button>
            ))}
          </div>

          {filteredEvents.length > 0 ? (
            <div className="pb-24">
              {showPlanner && (
                <div className="mb-8">
                  <h2 className="text-3xl font-black mb-2 flex items-center gap-3 text-amber-500">
                    📌 Rencana Upload Saya
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Anda telah menyimpan <span className="font-bold">{pinnedEvents.length}</span> acara.
                  </p>
                </div>
              )}

              {showAllYear || showPlanner ? (
                months.map((monthName, mIndex) => {
                  const monthEvents = filteredEvents.filter(e => e.month === mIndex);
                  if (monthEvents.length === 0) return null;
                  
                  const isMonthExpanded = 
                    searchQuery.trim().length > 0 || 
                    (showPlanner ? !expandedMonths.includes(mIndex) : expandedMonths.includes(mIndex));
                  
                  return (
                    <div key={monthName} className="mb-8">
                      <div 
                        onClick={() => toggleMonthExpand(mIndex)}
                        className={`flex items-center gap-4 mb-4 cursor-pointer group px-2 py-2 -mx-2 rounded-xl transition-colors ${isDarkMode ? 'hover:bg-slate-900/50' : 'hover:bg-slate-200/50'}`}
                      >
                        <h2 className={`text-2xl font-black flex items-center gap-2 transition-colors ${isDarkMode ? 'group-hover:text-indigo-400' : 'group-hover:text-indigo-600'}`}>
                          {monthName} {currentYear}
                          {isMonthExpanded ? <ChevronUp className="w-5 h-5 opacity-50" /> : <ChevronDown className="w-5 h-5 opacity-50" />}
                        </h2>
                        <div className={`flex-1 h-px transition-colors ${isDarkMode ? 'bg-slate-800 group-hover:bg-slate-700' : 'bg-slate-200 group-hover:bg-slate-300'}`}></div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-600'}`}>
                          {monthEvents.length} Acara
                        </span>
                      </div>
                      
                      {isMonthExpanded && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                          <EventList events={monthEvents} isDarkMode={isDarkMode} onTogglePin={togglePin} pinnedEvents={pinnedEvents} />
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div>
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl font-black mb-2 flex items-center gap-3">
                        {months[selectedMonth]} {currentYear}
                        <span className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-200/50'}`}>
                          {getSeasonIcon(selectedMonth)}
                        </span>
                      </h2>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Menampilkan <span className="font-bold">{filteredEvents.length}</span> acara
                      </p>
                    </div>
                    
                    {!searchQuery && (
                      <button
                        onClick={() => setShowCalendar(!showCalendar)}
                        className={`mt-4 md:mt-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                          isDarkMode 
                            ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
                        }`}
                      >
                        <CalendarDays className="w-4 h-4"/>
                        {showCalendar ? 'Sembunyikan Kalender' : 'Lihat Kalender'}
                      </button>
                    )}
                  </div>
                  
                  {/* Container Kalender yang bisa disembunyikan */}
                  {!searchQuery && showCalendar && (
                    <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                      <MonthCalendarGrid 
                        year={currentYear} 
                        monthIndex={selectedMonth} 
                        events={filteredEvents} 
                        isDarkMode={isDarkMode} 
                        onDayClick={handleDayClick}
                        pinnedEvents={pinnedEvents}
                      />
                    </div>
                  )}
                  
                  <EventList events={filteredEvents} isDarkMode={isDarkMode} pinnedEvents={pinnedEvents} onTogglePin={togglePin} />

                  <div className={`mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                    <button 
                      onClick={() => {
                        setSelectedMonth(prev => (prev === 0 ? 11 : prev - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all w-full sm:w-auto ${
                        isDarkMode 
                          ? 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800' 
                          : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 shadow-sm'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {months[selectedMonth === 0 ? 11 : selectedMonth - 1]}
                    </button>

                    <button 
                      onClick={() => {
                        setSelectedMonth(prev => (prev === 11 ? 0 : prev + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all w-full sm:w-auto ${
                        isDarkMode 
                          ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-900/20' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200'
                      }`}
                    >
                      {months[selectedMonth === 11 ? 0 : selectedMonth + 1]}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className={`text-center py-24 rounded-3xl border border-dashed ${
              isDarkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-300 bg-slate-50'
            } max-w-4xl mx-auto mx-4 sm:mx-auto`}>
              {showPlanner ? (
                <>
                  <Pin className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`} />
                  <h3 className="text-xl font-bold mb-2">Planner Kosong</h3>
                  <p className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>
                    Anda belum menyematkan acara apa pun. Matikan filter Planner untuk mulai mencari ide.
                  </p>
                </>
              ) : (
                <>
                  <Filter className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`} />
                  <h3 className="text-xl font-bold mb-2">Tidak ada acara ditemukan</h3>
                  <p className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>
                    Coba sesuaikan filter pencarian atau pilih kategori/negara lain.
                  </p>
                </>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCountry('Semua');
                  setSelectedCategory('Semua');
                  setShowPlanner(false);
                  setShowAllYear(true);
                }}
                className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
