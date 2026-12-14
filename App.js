
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

const GOLD = '#D6AD68';
const BLACK = '#0B0B0D';
const CARD = '#1B1B1E';
const MUTED = '#999999';

const initialServices = [
  { id: 1, name: 'Saç kesimi', price: 300, duration: '30 dk' },
  { id: 2, name: 'Sakal bakımı', price: 150, duration: '20 dk' },
  { id: 3, name: 'Saç + sakal', price: 400, duration: '45 dk' },
];

const initialAppointments = [
  { id: 1, customer: 'Ahmet Yılmaz', service: 'Saç kesimi', time: '10:00', date: '10 Aralık', status: 'Bekliyor' },
  { id: 2, customer: 'Mehmet Demir', service: 'Sakal bakımı', time: '11:30', date: '10 Aralık', status: 'Onaylandı' },
  { id: 3, customer: 'Can Kaya', service: 'Saç + sakal', time: '14:00', date: '10 Aralık', status: 'Bekliyor' },
];

const businesses = [
  {
    id: 1,
    name: 'Royal Barber',
    type: 'Erkek Kuaförü',
    category: 'Erkek',
    rating: '4.9',
    distance: '1.2 km uzaklıkta',
    description: 'Modern kesimler ve profesyonel bakım.',
    services: [
      { name: 'Saç kesimi', price: 300, duration: '30 dk' },
      { name: 'Sakal bakımı', price: 150, duration: '20 dk' },
      { name: 'Saç + sakal', price: 400, duration: '45 dk' },
    ],
  },
  {
    id: 2,
    name: 'Beauty Lounge',
    type: 'Güzellik Salonu',
    category: 'Güzellik',
    rating: '4.8',
    distance: '2.1 km uzaklıkta',
    description: 'Kendine ayırdığın özel zaman.',
    services: [
      { name: 'Cilt bakımı', price: 700, duration: '45 dk' },
      { name: 'Kaş tasarımı', price: 250, duration: '20 dk' },
      { name: 'Manikür', price: 350, duration: '30 dk' },
    ],
  },
  {
    id: 3,
    name: 'Elite Beauty',
    type: 'Kuaför ve Güzellik',
    category: 'Kuaför',
    rating: '4.9',
    distance: '3.4 km uzaklıkta',
    description: 'Saç ve güzellikte premium hizmet.',
    services: [
      { name: 'Saç kesimi', price: 400, duration: '40 dk' },
      { name: 'Fön', price: 250, duration: '30 dk' },
      { name: 'Saç boyama', price: 1500, duration: '120 dk' },
    ],
  },
];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('10');
  const [selectedTime, setSelectedTime] = useState('14:00');
  const [paymentMethod, setPaymentMethod] = useState('İşletmede ödeme');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tümü');

  // İşletme paneli verileri
  const [ownerServices, setOwnerServices] = useState(initialServices);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [businessName, setBusinessName] = useState('Royal Barber');
  const [businessType, setBusinessType] = useState('Erkek Kuaförü');
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('');
  const [openingTime, setOpeningTime] = useState('09:00');
  const [closingTime, setClosingTime] = useState('20:00');

  const goldButton = {
    backgroundColor: GOLD,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  };

  const goldText = {
    color: BLACK,
    fontWeight: 'bold',
    fontSize: 15,
  };

  const heading = {
    color: GOLD,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 13,
  };

  const inputStyle = {
    backgroundColor: CARD,
    color: 'white',
    borderRadius: 12,
    padding: 15,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#444',
  };

  const filteredBusinesses = businesses.filter((business) => {
    const matchesCategory =
      category === 'Tümü' || business.category === category;
    const matchesSearch =
      business.name.toLowerCase().includes(search.toLowerCase()) ||
      business.type.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openBusiness = (business) => {
    setSelectedBusiness(business);
    setSelectedService(null);
    setBookingConfirmed(false);
    setScreen('business');
  };

  const updateAppointment = (id, status) => {
    setAppointments((old) =>
      old.map((item) => item.id === id ? { ...item, status } : item)
    );
  };

  const addService = () => {
    if (!newServiceName.trim() || !newServicePrice.trim()) return;

    const price = Number(newServicePrice);
    if (!Number.isFinite(price) || price <= 0) return;

    setOwnerServices((old) => [
      ...old,
      {
        id: Date.now(),
        name: newServiceName.trim(),
        price,
        duration: '30 dk',
      },
    ]);

    setNewServiceName('');
    setNewServicePrice('');
  };

  const removeService = (id) => {
    setOwnerServices((old) => old.filter((service) => service.id !== id));
  };

  const businessCard = (business) => (
    <TouchableOpacity
      key={business.id}
      onPress={() => openBusiness(business)}
      style={{
        backgroundColor: CARD,
        borderRadius: 17,
        padding: 18,
        marginBottom: 13,
        borderWidth: 1,
        borderColor: '#333',
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: GOLD, fontSize: 11, letterSpacing: 2 }}>
            VİZORA PREMIUM
          </Text>
          <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold', marginTop: 8 }}>
            {business.name}
          </Text>
          <Text style={{ color: MUTED, marginTop: 5 }}>
            {business.type}
          </Text>
          <Text style={{ color: GOLD, marginTop: 10 }}>
            ★ {business.rating} · {business.distance}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => setFavorites((old) =>
            old.includes(business.id)
              ? old.filter((id) => id !== business.id)
              : [...old, business.id]
          )}
        >
          <Text style={{ color: GOLD, fontSize: 25 }}>
            {favorites.includes(business.id) ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={{ color: '#BBB', marginTop: 12 }}>
        {business.description}
      </Text>
      <View style={[goldButton, { marginTop: 15, padding: 12 }]}>
        <Text style={goldText}>İşletmeyi incele →</Text>
      </View>
    </TouchableOpacity>
  );

  const backButton = (target = 'home') => (
    <TouchableOpacity onPress={() => setScreen(target)}>
      <Text style={{ color: GOLD, fontSize: 17, marginBottom: 22 }}>
        ← Geri dön
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BLACK }}>
      <StatusBar barStyle="light-content" backgroundColor={BLACK} />

      {screen === 'home' && (
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 35 }}>
          <Text style={{ color: GOLD, fontSize: 30, fontWeight: 'bold', letterSpacing: 3 }}>
            VİZORA
          </Text>
          <Text style={{ color: MUTED, fontSize: 11, letterSpacing: 2, marginTop: 4 }}>
            GÜZELLİĞİNE ZAMAN AYIR.
          </Text>

          <View style={{ marginTop: 32 }}>
            <Text style={{ color: 'white', fontSize: 29, fontWeight: 'bold' }}>
              Kendine ayırdığın
            </Text>
            <Text style={{ color: GOLD, fontSize: 29, fontWeight: 'bold' }}>
              en güzel zaman.
            </Text>
            <Text style={{ color: MUTED, marginTop: 10 }}>
              Sana en uygun salonu keşfet, randevunu kolayca oluştur.
            </Text>
          </View>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Salon veya kuaför ara..."
            placeholderTextColor="#888"
            style={inputStyle}
          />

          <Text style={heading}>Kategoriler</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
            {['Tümü', 'Erkek', 'Kuaför', 'Güzellik'].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setCategory(item)}
                style={{
                  backgroundColor: category === item ? GOLD : CARD,
                  padding: 12,
                  borderRadius: 22,
                }}
              >
                <Text style={{
                  color: category === item ? BLACK : 'white',
                  fontWeight: 'bold',
                }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={heading}>Öne çıkan işletmeler</Text>
          {filteredBusinesses.map(businessCard)}

          <TouchableOpacity
            onPress={() => setScreen('ownerLogin')}
            style={{
              backgroundColor: '#211B16',
              padding: 20,
              borderRadius: 16,
              marginTop: 12,
            }}
          >
            <Text style={{ color: GOLD, fontSize: 19, fontWeight: 'bold' }}>
              İşletme sahibi misiniz?
            </Text>
            <Text style={{ color: 'white', marginTop: 8 }}>
              VİZORA işletme paneline geçin →
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'business' && selectedBusiness && (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          {backButton()}
          <Text style={{ color: GOLD, fontSize: 12, letterSpacing: 2 }}>
            İŞLETME PROFİLİ
          </Text>
          <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 10 }}>
            {selectedBusiness.name}
          </Text>
          <Text style={{ color: MUTED, marginTop: 8 }}>
            {selectedBusiness.type}
          </Text>
          <Text style={{ color: GOLD, marginTop: 12 }}>
            ★ {selectedBusiness.rating} · {selectedBusiness.distance}
          </Text>

          {bookingConfirmed ? (
            <View style={{ alignItems: 'center', marginTop: 50 }}>
              <Text style={{ color: GOLD, fontSize: 60 }}>✓</Text>
              <Text style={{ color: GOLD, fontSize: 25, fontWeight: 'bold', marginTop: 15 }}>
                Randevu talebin hazır!
              </Text>
              <Text style={{ color: 'white', marginTop: 20 }}>
                {selectedService?.name}
              </Text>
              <Text style={{ color: MUTED, marginTop: 10 }}>
                {selectedDate} Aralık · {selectedTime}
              </Text>
              <Text style={{ color: GOLD, marginTop: 12 }}>
                {paymentMethod}
              </Text>
              <TouchableOpacity
                style={[goldButton, { marginTop: 30, width: '100%' }]}
                onPress={() => setScreen('home')}
              >
                <Text style={goldText}>Ana sayfaya dön</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={heading}>Hizmet seçimi</Text>
              {selectedBusiness.services.map((service) => (
                <TouchableOpacity
                  key={service.name}
                  onPress={() => setSelectedService(service)}
                  style={{
                    backgroundColor: selectedService?.name === service.name ? '#493820' : CARD,
                    borderWidth: 1,
                    borderColor: selectedService?.name === service.name ? GOLD : '#444',
                    borderRadius: 13,
                    padding: 16,
                    marginBottom: 10,
                  }}
                >
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>
                    {service.name}
                  </Text>
                  <Text style={{ color: GOLD, marginTop: 7 }}>
                    {service.duration} · {service.price} TL
                  </Text>
                </TouchableOpacity>
              ))}

              <Text style={heading}>Tarih seç</Text>
              <Text style={{ color: MUTED, fontSize: 12 }}>
                Örnek tarihler – gerçek müsaitlik henüz bağlı değil.
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {['10', '11', '12', '13', '14'].map((day) => (
                  <TouchableOpacity
                    key={day}
                    onPress={() => setSelectedDate(day)}
                    style={{
                      backgroundColor: selectedDate === day ? GOLD : CARD,
                      padding: 13,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={{ color: selectedDate === day ? BLACK : 'white' }}>
                      {day} Aralık
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={heading}>Saat seç</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
                {['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'].map((time) => (
                  <TouchableOpacity
                    key={time}
                    onPress={() => setSelectedTime(time)}
                    style={{
                      backgroundColor: selectedTime === time ? GOLD : CARD,
                      padding: 13,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={{ color: selectedTime === time ? BLACK : 'white' }}>
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={heading}>Ödeme yöntemi</Text>
              {['İşletmede ödeme', 'Online ödeme'].map((method) => (
                <TouchableOpacity
                  key={method}
                  onPress={() => setPaymentMethod(method)}
                  style={{
                    backgroundColor: CARD,
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 9,
                    borderWidth: 1,
                    borderColor: paymentMethod === method ? GOLD : '#444',
                  }}
                >
                  <Text style={{ color: 'white' }}>
                    {paymentMethod === method ? '● ' : '○ '}{method}
                  </Text>
                </TouchableOpacity>
              ))}

              <Text style={{ color: GOLD, fontSize: 23, fontWeight: 'bold', marginVertical: 20 }}>
                {selectedService ? `${selectedService.price} TL` : 'Hizmet seçiniz'}
              </Text>

              <TouchableOpacity
                disabled={!selectedService}
                onPress={() => setBookingConfirmed(true)}
                style={[goldButton, { opacity: selectedService ? 1 : 0.4 }]}
              >
                <Text style={goldText}>Randevumu oluştur →</Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      )}

      {screen === 'ownerLogin' && (
        <ScrollView contentContainerStyle={{ padding: 22 }}>
          {backButton()}
          <Text style={{ color: GOLD, fontSize: 12, letterSpacing: 2 }}>
            VİZORA BUSINESS
          </Text>
          <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 12 }}>
            İşletme yönetimi
          </Text>
          <Text style={{ color: MUTED, marginTop: 10, lineHeight: 22 }}>
            İşletmeni yönet, randevularını takip et ve müşterilerine daha kolay ulaş.
          </Text>

          <View style={{ backgroundColor: CARD, padding: 20, borderRadius: 16, marginTop: 28 }}>
            <Text style={{ color: GOLD, fontSize: 18, fontWeight: 'bold' }}>
              Demo işletme girişi
            </Text>
            <Text style={{ color: MUTED, marginTop: 10 }}>
              Şimdilik örnek yönetim panelini açabilirsin. Gerçek hesap girişi sonraki aşamada eklenecek.
            </Text>
            <TouchableOpacity
              onPress={() => setScreen('dashboard')}
              style={[goldButton, { marginTop: 22 }]}
            >
              <Text style={goldText}>Demo panele giriş yap →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {screen === 'dashboard' && (
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          <Text style={{ color: GOLD, fontSize: 12, letterSpacing: 2 }}>
            VİZORA BUSINESS PANEL
          </Text>
          <Text style={{ color: 'white', fontSize: 27, fontWeight: 'bold', marginTop: 10 }}>
            Hoş geldin!
          </Text>
          <Text style={{ color: MUTED, marginTop: 6 }}>
            {businessName} · İşletme yönetimi
          </Text>

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 25 }}>
            <View style={{ flex: 1, backgroundColor: CARD, padding: 16, borderRadius: 14 }}>
              <Text style={{ color: MUTED, fontSize: 12 }}>Toplam randevu</Text>
              <Text style={{ color: GOLD, fontSize: 28, fontWeight: 'bold', marginTop: 8 }}>
                {appointments.length}
              </Text>
            </View>
            <View style={{ flex: 1, backgroundColor: CARD, padding: 16, borderRadius: 14 }}>
              <Text style={{ color: MUTED, fontSize: 12 }}>Bekleyen</Text>
              <Text style={{ color: GOLD, fontSize: 28, fontWeight: 'bold', marginTop: 8 }}>
                {appointments.filter((a) => a.status === 'Bekliyor').length}
              </Text>
            </View>
          </View>

          <View style={{ backgroundColor: CARD, padding: 18, borderRadius: 15, marginTop: 13 }}>
            <Text style={{ color: MUTED }}>Örnek işletme puanı</Text>
            <Text style={{ color: GOLD, fontSize: 27, fontWeight: 'bold', marginTop: 7 }}>
              ★ 4.9 / 5
            </Text>
          </View>

          <Text style={heading}>Yönetim menüsü</Text>
          {[
            ['appointments', 'Randevuları yönet', 'Gelen talepleri onayla veya reddet'],
            ['services', 'Hizmetler ve fiyatlar', 'Hizmet ekle, fiyatları düzenle'],
            ['hours', 'Çalışma saatleri', 'Açılış ve kapanış saatlerini ayarla'],
            ['profile', 'İşletme profili', 'İşletme bilgilerini düzenle'],
          ].map(([target, title, description]) => (
            <TouchableOpacity
              key={target}
              onPress={() => setScreen(target)}
              style={{
                backgroundColor: CARD,
                borderRadius: 14,
                padding: 17,
                marginBottom: 11,
                borderWidth: 1,
                borderColor: '#333',
              }}
            >
              <Text style={{ color: GOLD, fontSize: 17, fontWeight: 'bold' }}>
                {title} →
              </Text>
              <Text style={{ color: MUTED, marginTop: 6 }}>
                {description}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            onPress={() => setScreen('home')}
            style={{ marginTop: 15, padding: 15, alignItems: 'center' }}
          >
            <Text style={{ color: MUTED }}>Müşteri uygulamasına dön</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'appointments' && (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          {backButton('dashboard')}
          <Text style={{ color: GOLD, fontSize: 25, fontWeight: 'bold' }}>
            Randevular
          </Text>
          <Text style={{ color: MUTED, marginTop: 8 }}>
            Örnek müşteri randevu talepleri
          </Text>

          {appointments.map((appointment) => (
            <View
              key={appointment.id}
              style={{
                backgroundColor: CARD,
                borderRadius: 15,
                padding: 17,
                marginTop: 15,
                borderWidth: 1,
                borderColor: '#333',
              }}
            >
              <Text style={{ color: 'white', fontSize: 17, fontWeight: 'bold' }}>
                {appointment.customer}
              </Text>
              <Text style={{ color: MUTED, marginTop: 8 }}>
                {appointment.service}
              </Text>
              <Text style={{ color: MUTED, marginTop: 5 }}>
                {appointment.date} · {appointment.time}
              </Text>
              <Text style={{
                color: appointment.status === 'Onaylandı' ? '#8DD49A' :
                  appointment.status === 'Reddedildi' ? '#E58A8A' : GOLD,
                marginTop: 12,
                fontWeight: 'bold',
              }}>
                Durum: {appointment.status}
              </Text>

              {appointment.status === 'Bekliyor' && (
                <View style={{ flexDirection: 'row', gap: 9, marginTop: 15 }}>
                  <TouchableOpacity
                    onPress={() => updateAppointment(appointment.id, 'Onaylandı')}
                    style={{ flex: 1, backgroundColor: '#254B32', padding: 12, borderRadius: 10, alignItems: 'center' }}
                  >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Onayla</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => updateAppointment(appointment.id, 'Reddedildi')}
                    style={{ flex: 1, backgroundColor: '#542A2A', padding: 12, borderRadius: 10, alignItems: 'center' }}
                  >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Reddet</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))}
        </ScrollView>
      )}

      {screen === 'services' && (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          {backButton('dashboard')}
          <Text style={{ color: GOLD, fontSize: 25, fontWeight: 'bold' }}>
            Hizmetler ve fiyatlar
          </Text>
          <Text style={{ color: MUTED, marginTop: 8 }}>
            İşletmendeki hizmetleri yönet.
          </Text>

          {ownerServices.map((service) => (
            <View
              key={service.id}
              style={{
                backgroundColor: CARD,
                borderRadius: 13,
                padding: 16,
                marginTop: 13,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>
                  {service.name}
                </Text>
                <Text style={{ color: GOLD, marginTop: 6 }}>
                  {service.price} TL · {service.duration}
                </Text>
              </View>
              <TouchableOpacity onPress={() => removeService(service.id)}>
                <Text style={{ color: '#E58A8A', fontWeight: 'bold' }}>Sil</Text>
              </TouchableOpacity>
            </View>
          ))}

          <Text style={heading}>Yeni hizmet ekle</Text>
          <TextInput
            value={newServiceName}
            onChangeText={setNewServiceName}
            placeholder="Hizmet adı"
            placeholderTextColor="#888"
            style={inputStyle}
          />
          <TextInput
            value={newServicePrice}
            onChangeText={setNewServicePrice}
            placeholder="Fiyat (TL)"
            placeholderTextColor="#888"
            keyboardType="numeric"
            style={inputStyle}
          />
          <TouchableOpacity
            onPress={addService}
            style={[goldButton, { marginTop: 16 }]}
          >
            <Text style={goldText}>+ Hizmet ekle</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'hours' && (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          {backButton('dashboard')}
          <Text style={{ color: GOLD, fontSize: 25, fontWeight: 'bold' }}>
            Çalışma saatleri
          </Text>
          <Text style={{ color: MUTED, marginTop: 9 }}>
            İşletmenin günlük çalışma saatlerini belirle.
          </Text>

          <Text style={heading}>Açılış saati</Text>
          <TextInput
            value={openingTime}
            onChangeText={setOpeningTime}
            placeholder="09:00"
            placeholderTextColor="#888"
            style={inputStyle}
          />

          <Text style={heading}>Kapanış saati</Text>
          <TextInput
            value={closingTime}
            onChangeText={setClosingTime}
            placeholder="20:00"
            placeholderTextColor="#888"
            style={inputStyle}
          />

          <View style={{ backgroundColor: CARD, borderRadius: 14, padding: 17, marginTop: 20 }}>
            <Text style={{ color: MUTED }}>Mevcut çalışma aralığı</Text>
            <Text style={{ color: GOLD, fontSize: 25, fontWeight: 'bold', marginTop: 8 }}>
              {openingTime} – {closingTime}
            </Text>
          </View>
          <Text style={{ color: MUTED, fontSize: 12, marginTop: 12 }}>
            Bu örnek ayarlar henüz sunucuya kaydedilmez.
          </Text>
        </ScrollView>
      )}

      {screen === 'profile' && (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          {backButton('dashboard')}
          <Text style={{ color: GOLD, fontSize: 25, fontWeight: 'bold' }}>
            İşletme profili
          </Text>
          <Text style={heading}>İşletme adı</Text>
          <TextInput
            value={businessName}
            onChangeText={setBusinessName}
            style={inputStyle}
            placeholderTextColor="#888"
          />
          <Text style={heading}>İşletme kategorisi</Text>
          <TextInput
            value={businessType}
            onChangeText={setBusinessType}
            style={inputStyle}
            placeholderTextColor="#888"
          />
          <View style={{ backgroundColor: CARD, padding: 17, borderRadius: 13, marginTop: 20 }}>
            <Text style={{ color: MUTED }}>
              İşletme bilgileri bu prototipte yalnızca uygulama açıkken tutulur.
            </Text>
          </View>
        </ScrollView>
      )}

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#151517',
        borderTopWidth: 1,
        borderTopColor: '#333',
        paddingVertical: 12,
      }}>
        <TouchableOpacity onPress={() => setScreen('home')} style={{ alignItems: 'center' }}>
          <Text style={{ color: screen === 'home' || screen === 'business' ? GOLD : MUTED, fontSize: 20 }}>⌂</Text>
          <Text style={{ color: screen === 'home' || screen === 'business' ? GOLD : MUTED, fontSize: 11 }}>Keşfet</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setScreen('ownerLogin')} style={{ alignItems: 'center' }}>
          <Text style={{ color: screen !== 'home' && screen !== 'business' ? GOLD : MUTED, fontSize: 20 }}>▣</Text>
          <Text style={{ color: screen !== 'home' && screen !== 'business' ? GOLD : MUTED, fontSize: 11 }}>İşletme</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
