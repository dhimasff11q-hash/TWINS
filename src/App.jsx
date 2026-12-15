import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, CalendarDays, Music, Play, Pause, Coffee, 
  UtensilsCrossed, Waves, Ticket, Users, UserCheck, Send, Sparkles
} from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan Spesial');
  const [rsvpName, setRsvpName] = useState('');
  const [attendanceType, setAttendanceType] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
      const decodedName = decodeURIComponent(toParam).replace(/\+/g, ' ');
      setGuestName(decodedName);
      setRsvpName(decodedName);
    }
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.log("Autoplay dicegah oleh browser:", error);
      });
      setIsPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const sendWhatsApp = (phone, recipientName) => {
    if (!attendanceType) {
      alert('Silakan pilih jenis kehadiran terlebih dahulu (Hadir Sendiri atau Bersama Rombongan).');
      return;
    }
    const message = `Halo ${recipientName},\n\nSaya ${rsvpName} ingin mengonfirmasi kehadiran saya *${attendanceType}* untuk acara Soft Opening Twins (Cafe - Resto - Kolam Renang) pada Selasa, 15 Desember 2026.\n\nTerima kasih.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-start sm:items-center sm:py-8 font-sans">
      <audio ref={audioRef} src="/musik.mp3" loop />

      <div className="w-full max-w-[480px] bg-gradient-to-b from-[#0284C7] to-[#0369A1] min-h-screen sm:min-h-[800px] sm:rounded-2xl sm:shadow-2xl overflow-hidden relative text-white">
        
        {/* ================= LAYAR SAMPUL (COVER) ================= */}
        {!isOpen && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#0284C7] to-[#0369A1] p-6 text-center">
            <div className="mb-8 animate-bounce">
              <Sparkles className="w-16 h-16 text-[#FACC15] mx-auto mb-4" />
              <h1 className="text-3xl font-bold tracking-wider text-white mb-2">TWINS</h1>
              <p className="text-lg font-medium text-blue-100">Cafe - Resto - Kolam Renang</p>
            </div>
            
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-6 w-full max-w-sm mb-8">
              <p className="text-base text-blue-50 mb-4">Kepada Yth. Bapak / Saudara:</p>
              <p className="text-2xl font-bold text-white break-words">{guestName}</p>
            </div>

            <button
              onClick={handleOpenInvitation}
              className="w-full max-w-sm bg-[#FACC15] hover:bg-yellow-300 text-slate-900 font-bold text-lg py-4 px-8 rounded-xl shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2"
            >
              <Play className="w-6 h-6 fill-current" />
              BUKA UNDANGAN
            </button>
          </div>
        )}

        {/* ================= ISI HALAMAN UTAMA ================= */}
        {isOpen && (
          <div className="pb-24 animate-fade-in">
            
            {/* 1. Header — DENGAN SALAM & KALIMAT SYUKUR */}
            <div className="text-center pt-10 pb-8 px-6">
              <Sparkles className="w-10 h-10 text-[#FACC15] mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">TWINS</h1>
              <p className="text-xl font-semibold text-blue-100 mb-6">Cafe - Resto - Kolam Renang</p>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                {/* Salam Arab */}
                <p 
                  className="text-2xl font-bold text-[#FACC15] mb-5 leading-relaxed" 
                  dir="rtl" 
                  lang="ar"
                  style={{ fontFamily: "'Amiri', 'Traditional Arabic', serif" }}
                >
                  ٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللَّٰهِ وَبَرَكَاتُهُ
                </p>

                {/* Kalimat Syukur & Undangan */}
                <p className="text-base leading-relaxed text-white">
                  Tanpa mengurangi rasa syukur kepada Allah SWT atas segala berkah dan rahmat-Nya, dengan penuh sukacita kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara <strong>Soft Opening</strong> Twins Cafe - Resto - Kolam Renang.
                </p>
              </div>
            </div>

            {/* 2. Kartu Waktu & Lokasi */}
            <div className="px-4 mb-6">
              <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-[#0284C7] p-3 rounded-full text-white shrink-0">
                    <CalendarDays className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Waktu Acara</h3>
                    <p className="text-base text-slate-600 mt-1">Selasa, 15 Desember 2026</p>
                    <p className="text-base text-slate-600">Pukul 10.00 WIB - Selesai</p>
                  </div>
                </div>
                
                <div className="border-t border-slate-200 my-4"></div>
                
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-[#DC2626] p-3 rounded-full text-white shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Lokasi</h3>
                    <p className="text-base text-slate-600 mt-1 leading-relaxed">
                      Jl. Rejoso No.59, Area Sawah, Pager, Kec. Purwosari, Pasuruan, Jawa Timur 67162
                    </p>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jl.+Rejoso+No.59,+Pager,+Kec.+Purwosari,+Pasuruan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-base py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  BUKA GOOGLE MAPS
                </a>
              </div>
            </div>

            {/* 3. Kartu Hiburan Spesial */}
            <div className="px-4 mb-6">
              <div className="bg-gradient-to-r from-[#DC2626] to-red-500 rounded-2xl p-6 shadow-xl text-center border-2 border-yellow-300">
                <Sparkles className="w-8 h-8 text-[#FACC15] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">DIMERIAHKAN OLEH:</h3>
                <p className="text-2xl font-black text-[#FACC15] tracking-wide">SOUND HOREGG NJM AUDIO</p>
                <p className="text-sm text-red-100 mt-2">Siap menggetarkan suasana dengan sound system berkualitas!</p>
              </div>
            </div>

            {/* 4. Kartu E-Voucher Diskon */}
            <div className="px-4 mb-6">
              <div className="bg-[#FEF9C3] border-2 border-dashed border-[#DC2626] rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                  SPECIAL GIFT
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <Ticket className="w-8 h-8 text-[#DC2626]" />
                  <h3 className="text-xl font-bold text-[#DC2626]">E-VOUCHER DISKON</h3>
                </div>
                <p className="text-2xl font-black text-slate-900 mb-2">DISCOUNT 20%</p>
                <p className="text-base font-semibold text-slate-700 mb-4">TIKET MASUK KOLAM RENANG</p>
                
                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Nama Penerima Voucher:</p>
                  <p className="text-lg font-bold text-[#0284C7]">{guestName}</p>
                </div>
                <p className="text-xs text-slate-500 mt-3 text-center">
                  *Tunjukkan layar ini kepada petugas loket masuk untuk mendapatkan diskon.
                </p>
              </div>
            </div>

            {/* 5. Fasilitas Utama */}
            <div className="px-4 mb-8">
              <h3 className="text-xl font-bold text-white text-center mb-4">FASILITAS UTAMA</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
                  <Coffee className="w-8 h-8 text-[#FACC15] mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">Cafe</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
                  <UtensilsCrossed className="w-8 h-8 text-[#FACC15] mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">Resto</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
                  <Waves className="w-8 h-8 text-[#FACC15] mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">Kolam Renang</p>
                </div>
              </div>
            </div>

            {/* 6. Konfirmasi Kehadiran (RSVP) */}
            <div className="px-4 mb-8">
              <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <UserCheck className="w-7 h-7 text-[#0284C7]" />
                  <h3 className="text-xl font-bold text-slate-900">Konfirmasi Kehadiran</h3>
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Tamu</label>
                  <input
                    type="text"
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    className="w-full text-base border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent text-slate-900"
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Jenis Kehadiran</label>
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      onClick={() => setAttendanceType('Hadir Sendiri')}
                      className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 font-bold text-base transition-all ${
                        attendanceType === 'Hadir Sendiri'
                          ? 'border-[#0284C7] bg-blue-50 text-[#0284C7]'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Users className="w-5 h-5" />
                      Hadir Sendiri
                    </button>
                    <button
                      onClick={() => setAttendanceType('Hadir Bersama Keluarga/Rombongan')}
                      className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 font-bold text-base transition-all ${
                        attendanceType === 'Hadir Bersama Keluarga/Rombongan'
                          ? 'border-[#0284C7] bg-blue-50 text-[#0284C7]'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Users className="w-5 h-5" />
                      Hadir Bersama Rombongan
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => sendWhatsApp('6281338378733', 'Admin Twins')}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold text-base py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <Send className="w-5 h-5" />
                    Konfirmasi ke Admin Twins
                  </button>
                  <button
                    onClick={() => sendWhatsApp('06281359812899', 'NJM Audio')}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-base py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <Send className="w-5 h-5" />
                    Konfirmasi ke NJM Audio
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pb-8 px-6">
              <p className="text-sm text-blue-100">
                Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.
              </p>
              <p className="text-lg font-bold text-white mt-4">Salam Hangat,<br />Manajemen Twins</p>
            </div>
          </div>
        )}

        {/* ================= TOMBOL MUSIK MELAYANG ================= */}
        {isOpen && (
          <button
            onClick={toggleMusic}
            className="fixed bottom-6 right-6 z-40 bg-[#FACC15] hover:bg-yellow-300 text-slate-900 p-4 rounded-full shadow-2xl border-2 border-white transition-transform active:scale-95 flex items-center justify-center"
            aria-label="Toggle Music"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
          </button>
        )}
      </div>
    </div>
  );
}