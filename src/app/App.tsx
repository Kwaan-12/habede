import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import couplePhoto from '../imports/Gemini_Generated_Image_dfuzewdfuzewdfuz.png';
import photo1 from '../imports/IMG_1019.jpg';
import photo2 from '../imports/IMG_1025.jpg';
import photo3 from '../imports/IMG_1175.jpg';
import photo4 from '../imports/IMG_1456.jpg';
import photo5 from '../imports/IMG_1465.jpg';
import photo6 from '../imports/IMG_0173.jpg';
import photo7 from '../imports/IMG_1176.jpg';
import photo8 from '../imports/IMG_8808.jpg';
import photo9 from '../imports/IMG_5007.jpg';
import photo10 from '../imports/IMG_5044.jpg';
import photo11 from '../imports/IMG_2833.jpg';
import photo12 from '../imports/IMG_2831.jpg';
import photo13 from '../imports/IMG_2834.jpg';
import photo14 from '../imports/IMG_0128.jpg';
import photo15 from '../imports/IMG_0138.jpg';
import photo16 from '../imports/IMG_0121.jpg';
import photo17 from '../imports/IMG_0129.jpg';
import photo18 from '../imports/IMG_2833-1.jpg';
import photo19 from '../imports/IMG_2831-1.jpg';
import photo20 from '../imports/IMG_2834-1.jpg';
import photo21 from '../imports/IMG_0128-1.jpg';
import photo22 from '../imports/IMG_0138-1.jpg';
import photo23 from '../imports/IMG_0121-1.jpg';
import photo24 from '../imports/IMG_0129-1.jpg';

export default function App() {
  const [cardOpened, setCardOpened] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (cardOpened) {
      const timer = setTimeout(() => setShowContent(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [cardOpened]);

  const handleOpenCard = () => {
    setCardOpened(true);

    // Confetti animation
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FFB6C1', '#FFD700', '#FFC0CB', '#FF69B4', '#FFDAB9']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FFB6C1', '#FFD700', '#FFC0CB', '#FF69B4', '#FFDAB9']
      });
    }, 250);

    // Try to play audio
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => {
            console.log('Audio autoplay blocked:', err);
          });
      }
    }, 500);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => console.log('Play error:', err));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-cream-50 to-rose-50 overflow-x-hidden">
      {/* Background music - Jamrud Selamat Ulang Tahun */}
      <audio ref={audioRef} loop src="/jamrud-selamat-ulang-tahun.mp3" />

      {/* Music Control Button */}
      {cardOpened && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={toggleMusic}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isPlaying ? (
            <Volume2 className="w-6 h-6" />
          ) : (
            <VolumeX className="w-6 h-6" />
          )}
        </motion.button>
      )}

      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Sparkle effects */}
      <SparkleEffect />

      {!cardOpened ? (
        /* Closed Card View */
        <section className="min-h-screen flex items-center justify-center px-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Greeting Card */}
            <div className="bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 rounded-3xl shadow-2xl p-12 md:p-16 max-w-2xl border-4 border-pink-300 relative overflow-hidden">
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 text-pink-400">
                <Heart className="w-8 h-8 fill-current" />
              </div>
              <div className="absolute top-4 right-4 text-rose-400">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="absolute bottom-4 left-4 text-rose-400">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="absolute bottom-4 right-4 text-pink-400">
                <Heart className="w-8 h-8 fill-current" />
              </div>

              {/* Card Content */}
              <div className="text-center space-y-8 relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <h1 className="mb-4 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 bg-clip-text text-transparent">
                    Selamat Ulang Tahun ke-22 Sayang ❤️
                  </h1>
                  <div className="text-rose-600 mb-6">
                    28 April 2004 - 28 April 2026
                  </div>
                </motion.div>

                <p className="text-rose-700 italic max-w-md mx-auto">
                  Untuk orang terspesial yang telah membuat setiap hari menjadi lebih indah
                </p>

                <motion.button
                  onClick={handleOpenCard}
                  className="mt-8 px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Klik untuk membuka 💝
                </motion.button>
              </div>
            </div>
          </motion.div>
        </section>
      ) : (
        /* Opened Card View */
        <>
          {/* Photo & Pantun Section */}
          <section className="min-h-screen flex items-center justify-center px-6 py-20 relative">
            <motion.div
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border-4 border-pink-200">
                {/* Photo */}
                <div className="relative">
                  <motion.img
                    src={couplePhoto}
                    alt="Our Adventure"
                    className="w-full h-auto"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-100/80 via-transparent to-transparent"></div>
                </div>

                {/* Pantun */}
                <AnimatePresence>
                  {showContent && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="p-8 md:p-12 bg-gradient-to-br from-pink-50 to-rose-50"
                    >
                      <div className="text-center space-y-4">
                        <div className="inline-block px-6 py-2 bg-rose-100 rounded-full mb-4">
                          <span className="text-rose-600 italic">Pantun Spesial</span>
                        </div>

                        <div className="space-y-3 text-gray-700 leading-relaxed">
                          <p className="italic">Jalan-jalan ke Bandung,</p>
                          <p className="italic">Jangan lupa beli peuyeum manis.</p>
                          <p className="text-rose-600 mt-4">Selamat ulang tahun cintaku tersayang,</p>
                          <p className="text-rose-600">Semoga hari-harimu selalu manis.</p>
                        </div>

                        <div className="flex justify-center gap-2 mt-6">
                          <Heart className="w-5 h-5 text-pink-500 fill-current animate-pulse" />
                          <Heart className="w-5 h-5 text-rose-500 fill-current animate-pulse" style={{ animationDelay: '0.2s' }} />
                          <Heart className="w-5 h-5 text-pink-500 fill-current animate-pulse" style={{ animationDelay: '0.4s' }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Scroll indicator */}
              {showContent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-center mt-8"
                >
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-pink-400"
                  >
                    <p className="text-sm mb-2">Scroll untuk membaca lebih lanjut</p>
                    <div className="w-6 h-10 border-2 border-pink-300 rounded-full mx-auto flex items-start justify-center p-2">
                      <div className="w-1 h-2 bg-pink-400 rounded-full"></div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </section>

          {/* Photo Collage Section */}
          {showContent && (
            <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center mb-12"
                >
                  <h2 className="text-rose-600 mb-4">Our Beautiful Memories ✨</h2>
                  <p className="text-gray-600 italic">Kenangan indah yang kita ciptakan bersama</p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                  <PolaroidPhoto src={photo1} delay={0} rotation={-3} caption="Dinner date 💕" />
                  <PolaroidPhoto src={photo2} delay={0.1} rotation={2} caption="Our adventure 🌙" />
                  <PolaroidPhoto src={photo3} delay={0.2} rotation={-2} caption="Tea garden 🍃" />
                  <PolaroidPhoto src={photo4} delay={0.3} rotation={3} caption="Sunset vibes 🌅" />
                  <PolaroidPhoto src={photo5} delay={0.4} rotation={-2} caption="Happy moments 👍" />
                  <PolaroidPhoto src={photo6} delay={0.5} rotation={2} caption="Night out 🌃" />
                  <PolaroidPhoto src={photo7} delay={0.6} rotation={-3} caption="Nature lovers 🌿" />
                  <PolaroidPhoto src={photo8} delay={0.7} rotation={3} caption="Photobooth fun 📸" />
                  <PolaroidPhoto src={photo9} delay={0.8} rotation={-1} caption="Beach day 🏖️" />
                  <PolaroidPhoto src={photo10} delay={0.9} rotation={2} caption="Travel buddy 🧳" />
                  <PolaroidPhoto src={photo11} delay={1.0} rotation={-2} caption="City vibes 🏙️" />
                  <PolaroidPhoto src={photo12} delay={1.1} rotation={3} caption="Silly faces 😄" />
                  <PolaroidPhoto src={photo13} delay={1.2} rotation={-3} caption="Jakarta trip ✌️" />
                  <PolaroidPhoto src={photo14} delay={1.3} rotation={2} caption="Sweet smile 😊" />
                  <PolaroidPhoto src={photo15} delay={1.4} rotation={-1} caption="Coffee time ☕" />
                  <PolaroidPhoto src={photo16} delay={1.5} rotation={3} caption="Theme park fun 🎢" />
                  <PolaroidPhoto src={photo17} delay={1.6} rotation={-2} caption="Perfect day 🌞" />
                  <PolaroidPhoto src={photo18} delay={1.7} rotation={2} caption="Happy together 🎉" />
                  <PolaroidPhoto src={photo19} delay={1.8} rotation={-3} caption="Goofy mood 😆" />
                  <PolaroidPhoto src={photo20} delay={1.9} rotation={3} caption="City adventure 🌆" />
                  <PolaroidPhoto src={photo21} delay={2.0} rotation={-1} caption="Cute selfie 🥰" />
                  <PolaroidPhoto src={photo22} delay={2.1} rotation={2} caption="Garden vibes 🌸" />
                  <PolaroidPhoto src={photo23} delay={2.2} rotation={-2} caption="Ride together 🎡" />
                  <PolaroidPhoto src={photo24} delay={2.3} rotation={3} caption="Sunshine day ☀️" />
                </div>
              </motion.div>
            </section>
          )}

          {/* Birthday Message Section */}
          {showContent && (
            <>
              <section className="min-h-screen flex items-center justify-center px-6 py-20">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="max-w-3xl mx-auto"
                >
                  <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-pink-100">
                    <div className="text-center mb-8">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="inline-block"
                      >
                        <Sparkles className="w-12 h-12 text-pink-500" />
                      </motion.div>
                    </div>

                    <div className="space-y-6 text-gray-700 leading-relaxed">
                      <p>
                        Selamat ulang tahun ke 22 sayangg 🎉🫣👏👏👏
                      </p>
                      <p>
                        Di usia ini, semoga kamu semakin kuat jasmani dan rohani, semakin dewasa, dan semakin di dekatkan dengan semua hal baik yang kamu kejar. Semoga setiap langkah kamu selalu dipenuhi kemudahan, terus setiap usaha kamu membawa hasil yang membanggakan semua orang.
                      </p>
                      <p>
                        Semoga selalu diberi kelancaran, dimudahkan dalam memahami semua data dan kata, dimudahkan dengan ide-ide, diberi ketenangan serta kelancaran saat mengerjakannya. Semoga semua mata kuliah yang kamu ambil juga diberi hasil terbaik, sesuai dengan kerja keras yang sudah kamu lakukan.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </section>

              {/* Anniversary Section */}
              <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-rose-100/50 to-pink-100/50">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="max-w-3xl mx-auto text-center"
                >
                  <div className="mb-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="inline-block"
                    >
                      <Heart className="w-16 h-16 text-rose-500 fill-current" />
                    </motion.div>
                  </div>

                  <h2 className="mb-8 text-rose-600">Untuk kita, selamat anniversary yang pertama ❤️</h2>

                  <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-pink-100">
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                      <p>
                        Terima kasih banyakkk sudah berjuang, sudah memahami, dan juga sudah berjalan sejauh ini bersama. Semoga hubungan kita terus tumbuh, semakin kuat menghadapi apa pun ke depannya, serta selalu dipenuhi rasa saling percaya, sabar, dan sayang selama lamanyaaaaaaaaaaaaa..... takbirrr
                      </p>
                      <p className="text-rose-600 italic">
                        Semoga kita tetap memilih satu sama lain, bukan hanya di hari ini, tapi juga di hari-hari selanjutnya.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </section>

              {/* Apology Section */}
              <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-amber-50/50 to-orange-50/50 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-100/20 to-transparent"></div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="max-w-3xl mx-auto bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-amber-100 relative z-10"
                >
                  <div className="text-center mb-8">
                    <Sparkles className="w-12 h-12 text-amber-500 mx-auto" />
                  </div>

                  <p className="text-gray-700 leading-relaxed text-center">
                    Apabila aku selama setahun ini ada salah paham salah perkataan serta salah sangka yang buat kamu sakit hati aku meminta maaf dan smoga kita selalu diberi kemudahan aamiinn... sekali lagi takbirrr
                  </p>
                </motion.div>
              </section>

              {/* Final Section */}
              <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="text-center z-10"
                >
                  <motion.h1
                    className="mb-8 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Love You Always Sayanggkuuu ❤️
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pink-200 max-w-2xl mt-8"
                  >
                    <div className="flex justify-center gap-3 mb-6">
                      <Heart className="w-8 h-8 text-pink-500 fill-current animate-pulse" />
                      <Heart className="w-8 h-8 text-rose-500 fill-current animate-pulse" style={{ animationDelay: '0.2s' }} />
                      <Heart className="w-8 h-8 text-pink-500 fill-current animate-pulse" style={{ animationDelay: '0.4s' }} />
                    </div>
                    <p className="text-gray-600 italic">
                      Selamat ulang tahun ke-22 dan happy anniversary yang pertama. Semoga kita selalu bersama dalam suka dan duka. 💕
                    </p>
                  </motion.div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ delay: 2, duration: 2 }}
                  className="absolute bottom-8 text-pink-400 italic text-sm"
                >
                  Dibuat dengan cinta ❤️ 27 April 2026
                </motion.p>
              </section>
            </>
          )}
        </>
      )}
    </div>
  );
}

// Floating Hearts Component
function FloatingHearts() {
  const hearts = Array.from({ length: 12 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300/30"
          initial={{
            x: `${Math.random() * 100}vw`,
            y: '100vh',
          }}
          animate={{
            y: '-10vh',
            x: `${Math.random() * 100}vw`,
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
        >
          <Heart className="w-6 h-6 fill-current" />
        </motion.div>
      ))}
    </div>
  );
}

// Sparkle Effect Component
function SparkleEffect() {
  const sparkles = Array.from({ length: 20 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
        </motion.div>
      ))}
    </div>
  );
}

// Polaroid Photo Component
function PolaroidPhoto({
  src,
  delay,
  rotation,
  caption
}: {
  src: string;
  delay: number;
  rotation: number;
  caption: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.1,
        rotate: 0,
        zIndex: 10,
        transition: { duration: 0.3 }
      }}
      className="relative group cursor-pointer"
    >
      {/* Polaroid frame */}
      <div className="bg-white p-3 pb-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-sm">
        <div className="relative overflow-hidden bg-gray-100 aspect-square">
          <img
            src={src}
            alt={caption}
            className="w-full h-full object-cover"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-pink-500/0 group-hover:bg-pink-500/10 transition-all duration-300"></div>
        </div>

        {/* Caption */}
        <div className="absolute bottom-3 left-3 right-3 text-center">
          <p className="text-gray-700 text-sm">{caption}</p>
        </div>

        {/* Decorative tape effect */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-6 bg-pink-100/60 rotate-2 opacity-70"></div>
      </div>

      {/* Small hearts on hover */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileHover={{ opacity: 1, scale: 1 }}
        className="absolute -top-3 -right-3"
      >
        <Heart className="w-6 h-6 text-pink-500 fill-current" />
      </motion.div>
    </motion.div>
  );
}
