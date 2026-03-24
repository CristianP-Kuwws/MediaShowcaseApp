import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import YoutubePlayer from 'react-native-youtube-iframe';
import { styles } from './styles';

// Info

const Slides = [
  {
    id: '1',
    title: 'Barry',
    subtitle: 'Un sicario en busca de alguna dirección',
    image: require('./img/barryPortada.jpg'),
  },
  {
    id: '2',
    title: 'TEMPORADA 1',
    subtitle: 'El comienzo de todo.',
    image: require('./img/season1.jpg'),
  },
  {
    id: '3',
    title: 'PERSONAJES',
    subtitle: 'Los 3 personajes mas resaltables a mi parecer.',
    image: require('./img/barryCharacters.jpg'),
  },
];

const Characters = [
  {
    id: '1',
    name: 'Barry Berkman',
    role: 'Protagonista',
    description:
      'Barry Berkman era un marine estadounidense que se convirtió en asesino a sueldo tras ser dado de baja durante un servicio en Afganistán. Sus asesinatos eran organizados por su agente, Monroe Fuches, y operaban desde el área de Cleveland durante años, aunque sus asesinatos finalmente lo arrastraron a una profunda depresión y una crisis existencial.',
    image: require('./img/barry.jpeg'),
  },
  {
    id: '2',
    name: 'Gene Cousineau',
    role: 'Mentor de Barry',
    description:
      'Gene M. Cousineau es un ex actor y profesor de actuación que impartió clases de actuación en Los Ángeles durante la década de 2010. En 2018, conoció y fue mentor de Barry Berkman, convirtiéndose en una figura paterna sustituta para él, aunque desconoció su trabajo como sicario durante varios meses.',
    image: require('./img/Gene.jpg'),
  },
  {
    id: '3',
    name: 'Fuches Monroe',
    role: '"Amigo" de Barry',
    description:
      'Monroe Fuches, también conocido como "El Cuervo", es un exsoldado del Ejército estadounidense que se convirtió en un criminal manipulador en sus últimos años. Trabajó como agente del sicario Barry Berkman durante años, hasta que se mudaron a Los Ángeles para colaborar con la mafia chechena y Barry intentó dejar su vida criminal para convertirse en actor. Sintiéndose traicionado, Fuches intentó sabotear la nueva vida y las relaciones de Barry, lo que desencadenó una larga disputa entre ambos.',
    image: require('./img/Fuches.jpg'),
  },
];

const Moments = [
  {
    id: '1',
    title: 'Flashback de Guerra',
    description: 'Un recuerdo del peor error de Barry.',
    details:
      'El flashback que más atormenta a Barry durante la época del ejército revela lo que realmente sucedió después de que su amigo Albert recibiera un disparo en la cabeza. Un Barry enfurecido irrumpió en una casa cercana para matar al hombre que creía responsable delante de su familia, solo para descubrir que era completamente inocente.',
    videoId: 'HmH93HL-l9w', // link https://www.youtube.com/watch?v=HmH93HL-l9w
    image: require('./img/barryMoment1.jpg'),
  },
  {
    id: '2',
    title: 'Pelea en el Supermercado',
    description: 'Barry vs Ronny.',
    details:
      'Escena de uno de los mejores capítulos de Barry, siendo el capítulo más único y a su vez mejor planteado, tenso y entretenido dentro de la serie. La pelea contra Ronny en el supermercado es una pelea que nos muestra cómo sería una pelea entre un campeón marcial de Taekwondo y un soldado de guerra, en lo que podría llegar a ser el lugar más bizarro, un supermercado. La pelea se desenvuelve de tal forma que es difícil dejar de ver.',
    videoId: 'PrX4HCxJMlk', // link https://www.youtube.com/watch?v=PrX4HCxJMlk
    image: require('./img/barryMomento2.png'),
  },
  {
    id: '3',
    title: 'Masacre del Monasterio',
    description: 'Barry finalmente explota.',
    details:
      'En el final de la segunda temporada, Barry finalmente llega al límite con Fuches y conduce hasta el monasterio para matarlo. Fuches logra escapar, pero Barry masacra a casi todos los demás en el edificio. En su furia ciega y asesina, Barry mata a todos los asesinos chechenos que ha estado entrenando durante la temporada, incluyendo al que le agradeció a Barry por darle un verdadero propósito a su vida.',
    videoId: 'i1SjJzWq_3E', // https://www.youtube.com/watch?v=i1SjJzWq_3E
    image: require('./img/barryMomento3.jpg'),
  },
];

const About = {
  title: 'Barry',
  genre: 'Accion / Tragicomedia',
  seasons: '4 Temporadas',
  episodes: '32 Episodios',
  creator: 'Alec Berg y Bill Hader',
  year: '2018 - 2023',
  platform: 'HBO',
  synopsis:
    'La serie gira alrededor de Barry Berkman, un exmilitar con ciertos problemas convertido en sicario del Medio Oeste estadounidense que en un principio viaja a Los Ángeles para llevar a cabo un trabajo. Es durante ese trabajo que conoce a un grupo de aspirantes a actores de la escena teatral de Los Ángeles y descubre que el actuar podria ser su pasión. De ese modo se embarca en un camino para dejar atrás su carrera criminal y comenzar una nueva vida como aspirante a actor.',
};

const My_Video_Id = '4wRvg44k6wg';

const Contact = {
  name: 'Cristian Emmanuel Pacheco Cruz',
  collegeId: '2024-2016',
  email: 'pachecocruzc258@gmail.com',
  phone: '+1 809-444-5566',
  github: 'https://github.com/CristianP-Kuwws',
  description: 'Desarrollador en React Native.',
  image: require('./img/personalPfp.png'),
};

// ───────────────── Pages ────────────────────────

function CoverPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const handleScroll = (e: any) => {
    const index = Math.round(
      e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width,
    );
    setActiveSlide(index);
  };

  return (
    <View style={styles.page}>
      <FlatList
        ref={flatRef}
        data={Slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={item => item.id}
        style={styles.sliderList}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.slideImage} />
            <View style={styles.slideOverlay}>
              <Text style={styles.slideTitle}>{item.title}</Text>
              <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
            </View>
          </View>
        )}
      />

      <View style={styles.dotsContainer}>
        {Slides.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeSlide && styles.dotActive]}
          />
        ))}
      </View>

      <ScrollView>
        <View style={styles.coverInfo}>
          <Text style={styles.coverTitle}>{About.title}</Text>
          <Text style={styles.coverSubtitle}>{About.genre}</Text>
          <View style={styles.coverBadges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{About.seasons}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{About.platform}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function CharactersPage() {
  const [selected, setSelected] = useState<(typeof Characters)[0] | null>(null);

  if (selected) {
    return (
      <View style={styles.page}>
        <ScrollView>
          <Image source={selected.image} style={styles.modalImage} />
          <Text style={styles.modalTitle}>{selected.name}</Text>
          <Text style={styles.modalSubtitle}>{selected.role}</Text>
          <Text style={styles.modalText}>{selected.description}</Text>
        </ScrollView>
        <TouchableOpacity
          style={styles.modalClose}
          onPress={() => setSelected(null)}
        >
          <Text style={styles.modalCloseText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.sectionTitle}>Personajes</Text>
      <ScrollView>
        {Characters.map(char => (
          <TouchableOpacity
            key={char.id}
            style={styles.charCard}
            onPress={() => setSelected(char)}
          >
            <Image source={char.image} style={styles.charThumb} />
            <View style={styles.charCardInfo}>
              <Text style={styles.charName}>{char.name}</Text>
              <Text style={styles.charRole}>{char.role}</Text>
              <Text style={styles.charDesc} numberOfLines={2}>
                {char.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function MomentsPage() {
  const [selected, setSelected] = useState<(typeof Moments)[0] | null>(null);

  if (selected) {
    return (
      <View style={styles.page}>
        <ScrollView>
          <Text style={styles.modalTitle}>{selected.title}</Text>
          <View style={styles.videoWrapper}>
            <YoutubePlayer
              height={220}
              play={false}
              videoId={selected.videoId}
            />
          </View>
          <Text style={styles.modalText}>{selected.details}</Text>
        </ScrollView>
        <TouchableOpacity
          style={styles.modalClose}
          onPress={() => setSelected(null)}
        >
          <Text style={styles.modalCloseText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.sectionTitle}>Momentos favoritos</Text>
      <ScrollView>
        {Moments.map(moment => (
          <TouchableOpacity
            key={moment.id}
            style={styles.momentCard}
            onPress={() => setSelected(moment)}
          >
            <Image source={moment.image} style={styles.momentImage} />
            <View style={styles.momentInfo}>
              <Text style={styles.momentTitle}>{moment.title}</Text>
              <Text style={styles.momentDesc}>{moment.description}</Text>
              <Text style={styles.momentTap}>Toca para ver mas</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function AboutPage() {
  return (
    <View style={styles.page}>
      <ScrollView>
        <Text style={styles.sectionTitle}>Acerca de</Text>
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>{About.title}</Text>
          <Text style={styles.aboutGenre}>{About.genre}</Text>

          <View style={styles.aboutGrid}>
            {[
              { label: 'Año', value: About.year },
              { label: 'Creador', value: About.creator },
              { label: 'Temporadas', value: About.seasons },
              { label: 'Episodios', value: About.episodes },
              { label: 'Plataforma', value: About.platform },
            ].map(item => (
              <View key={item.label} style={styles.aboutRow}>
                <Text style={styles.aboutLabel}>{item.label}</Text>
                <Text style={styles.aboutValue}>{item.value}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.aboutSynopsisTitle}>Sinopsis</Text>
          <Text style={styles.aboutSynopsis}>{About.synopsis}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function MyLifePage() {
  return (
    <View style={styles.page}>
      <ScrollView>
        <Text style={styles.sectionTitle}>En Mi Vida</Text>
        <Text style={styles.myLifeText}>
          Aqui explico por que esta obra es importante para mi...
        </Text>
        <View style={styles.videoWrapper}>
          <YoutubePlayer height={220} play={true} videoId={My_Video_Id} />
        </View>
        <Text style={styles.myLifeDetail}>
          Descubrí esta serie mientras exploraba otra serie que también consta
          de un solo nombre, "Dexter". Pensé en verla porque podría resultar
          similar, pero me alegro de haberme equivocado; fue una serie rápida,
          entretenida de ver y cuyo mensaje final fue significativo para mí. En
          mi vida, es una serie que me recuerda que trabajar para convertirse en
          una buena persona requiere trabajo y compromiso, no solo buscar una
          salida fácil o decir que lo estás intentando, sino más bien dar la
          talla. Es un caso interesante, ya que Barry no es un personaje que
          merezca una redención, debido a que él mismo al final decidió escoger
          una salida fácil: escapar, y al final del día, eso tuvo sus
          consecuencias. El hecho de que los demás personajes de la serie hayan
          realmente evolucionado mientras él se quedó atrapado en la idea de que
          estaba haciendo lo correcto, cuando claramente no lo hacía, me parece
          un reflejo real de la vida.
        </Text>
      </ScrollView>
    </View>
  );
}

function HireMePage() {
  return (
    <View style={styles.page}>
      <ScrollView>
        <Text style={styles.sectionTitle}>Contratame</Text>
        <View style={styles.hireCard}>
          {<Image source={Contact.image} style={styles.hirePhoto} />}

          <Text style={styles.hireName}>{Contact.name}</Text>
          <Text style={styles.hireDesc}>{Contact.description}</Text>

          <View style={styles.hireInfo}>
            {[
              { label: 'Matricula', value: Contact.collegeId },
              { label: 'Email', value: Contact.email },
              { label: 'Telefono', value: Contact.phone },
              { label: 'GitHub', value: Contact.github },
            ].map(item => (
              <View key={item.label} style={styles.hireRow}>
                <Text style={styles.hireLabel}>{item.label}</Text>
                <Text style={styles.hireValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ─────────────────Navegacion────────────────────────

type Page = 'cover' | 'characters' | 'moments' | 'about' | 'mylife' | 'hire';

const Nav_Items: { id: Page; label: string }[] = [
  { id: 'cover', label: 'Portada' },
  { id: 'characters', label: 'Personajes' },
  { id: 'moments', label: 'Momentos' },
  { id: 'about', label: 'Acerca de' },
  { id: 'mylife', label: 'En mi vida' },
  { id: 'hire', label: 'Contratame' },
];

function App() {
  const [page, setPage] = useState<Page>('cover');

  const renderPage = () => {
    switch (page) {
      case 'cover':
        return <CoverPage />;
      case 'characters':
        return <CharactersPage />;
      case 'moments':
        return <MomentsPage />;
      case 'about':
        return <AboutPage />;
      case 'mylife':
        return <MyLifePage />;
      case 'hire':
        return <HireMePage />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{About.title}</Text>
        </View>

        <View style={styles.content}>{renderPage()}</View>

        <ScrollView
          horizontal
          style={styles.menu}
          contentContainerStyle={styles.menuContent}
          showsHorizontalScrollIndicator={false}
        >
          {Nav_Items.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuButton,
                page === item.id && styles.menuButtonActive,
              ]}
              onPress={() => setPage(item.id)}
            >
              <Text
                style={[
                  styles.menuButtonText,
                  page === item.id && styles.menuButtonTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Proyecto - React Native</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
