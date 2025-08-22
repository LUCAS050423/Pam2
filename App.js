import React, { useMemo, useState } from "react";
import { SafeAreaView, View, Text, Pressable, ScrollView, Platform } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const TABS = ["Informativo", "Quiz"];

const useTheme = () => {
  const colors = useMemo(() => ({
    bg: "#0b0d12",
    card: "#121721",
    text: "#e5e7eb",
    muted: "#94a3b8",
    primary: "#8b5cf6",
    border: "#1f2937",
    tabBg: "#0f141e",
  }), []);
  return { colors };
};

const Container = ({ colors, children }) => (
  <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
    <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: Platform.OS === "web" ? 16 : 0 }}>{children}</View>
  </SafeAreaView>
);

const Header = ({ title, colors }) => (
  <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
    <Text style={{ fontSize: 24, fontWeight: "800", color: colors.text }}>{title}</Text>
  </View>
);

const Card = ({ colors, children }) => (
  <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.border, shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 8, elevation: 3, marginBottom: 12 }}>
    {children}
  </View>
);

// ====== Informativo ======
const InformativoScreen = ({ colors }) => (
  <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
    <Card colors={colors}>
      <Text style={{ color: colors.text, fontSize: 22, fontWeight: "700", marginBottom: 12 }}>Museu da B3</Text>
      <Text style={{ color: colors.muted, lineHeight: 24, marginBottom: 12 }}>
        O Museu da B3 é um espaço interativo que oferece uma profunda imersão na história do mercado financeiro brasileiro. Desde a formação das primeiras bolsas até as modernas plataformas digitais, o museu documenta a evolução do mercado de capitais com riqueza de detalhes.
      </Text>
      <Text style={{ color: colors.muted, lineHeight: 24, marginBottom: 12 }}>
        As exposições destacam o pregão viva-voz, mostrando como corretores negociavam ações manualmente com sinais e gritos, permitindo aos visitantes reviver a experiência histórica de forma didática e envolvente.
      </Text>
      <Text style={{ color: colors.muted, lineHeight: 24, marginBottom: 12 }}>
        Áreas digitais interativas mostram o Home Broker, índices como o Ibovespa, Circuit Breakers e outros instrumentos financeiros, proporcionando aprendizado prático e visual sobre o funcionamento do mercado moderno.
      </Text>
      <Text style={{ color: colors.muted, lineHeight: 24, marginBottom: 12 }}>
        O museu oferece programas educativos que incluem oficinas, visitas guiadas, kits de aula e atividades alinhadas à BNCC, abordando conceitos de economia, cidadania e finanças pessoais, tornando-se um recurso pedagógico completo.
      </Text>
      <Text style={{ color: colors.muted, lineHeight: 24, marginBottom: 12 }}>
        Recursos multimídia, vídeos explicativos e simulações digitais complementam a visita, tornando a experiência mais interativa e imersiva. Palestras e workshops adicionais aprofundam o conhecimento sobre investimentos, estratégias de diversificação e gestão de risco.
      </Text>
      <Text style={{ color: colors.muted, lineHeight: 24 }}>
        Recomenda-se agendamento prévio para grupos e visitas escolares, garantindo melhor atendimento e uma experiência completa, educativa e envolvente para todos os públicos.
      </Text>
    </Card>
  </ScrollView>
);

// ====== Quiz ======
const QUIZ_QUESTIONS = [
  {
    question: "Quais elementos representam a história do mercado de capitais do Brasil?",
    items: [
      { id: "1", icon: "briefcase", label: "Pregão Viva-voz" },
      { id: "2", icon: "file-alt", label: "Boleta de Papel" },
      { id: "3", icon: "desktop", label: "Home Broker" },
      { id: "4", icon: "coins", label: "Dividendos" },
      { id: "5", icon: "wallet", label: "Carteira Diversificada" },
    ],
    correct: new Set(["1", "2", "3"]),
  },
  {
    question: "Quais instrumentos regulam o mercado financeiro brasileiro?",
    items: [
      { id: "1", icon: "chart-line", label: "Índice Ibovespa" },
      { id: "2", icon: "stopwatch", label: "Circuit Breaker" },
      { id: "3", icon: "user-tie", label: "IPO" },
      { id: "4", icon: "piggy-bank", label: "Fundo de Pensão" },
      { id: "5", icon: "file-invoice-dollar", label: "Derivativos" },
    ],
    correct: new Set(["1", "2", "5"]),
  },
  {
    question: "Quais práticas fazem parte de educação financeira e investimento?",
    items: [
      { id: "1", icon: "search-dollar", label: "Análise de Ações" },
      { id: "2", icon: "project-diagram", label: "Diversificação de Carteira" },
      { id: "3", icon: "calculator", label: "Simulação de Investimento" },
      { id: "4", icon: "hands-helping", label: "Negociação Viva-voz" },
      { id: "5", icon: "laptop", label: "Tecnologia Home Broker" },
    ],
    correct: new Set(["1", "2", "3"]),
  },
];

const QuizScreen = ({ colors }) => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const question = QUIZ_QUESTIONS[current];

  const toggle = (id) => {
    setSelected(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const nextQuestion = () => {
    setAnswers([...answers, selected]);
    setSelected([]);
    if (current < QUIZ_QUESTIONS.length - 1) setCurrent(current + 1);
    else setFinished(true);
  };

  if (finished) {
    const totalScore = answers.reduce((acc, ans, idx) => {
      const correctSet = QUIZ_QUESTIONS[idx].correct;
      return acc + ans.filter(id => correctSet.has(id)).length;
    }, 0);

    return (
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <Text style={{ color: colors.text, fontSize: 22, fontWeight: "800" }}>Quiz Finalizado!</Text>
        <Text style={{ color: colors.text, fontSize: 20, marginVertical: 12 }}>Pontuação: {totalScore} / {QUIZ_QUESTIONS.length * 3}</Text>
        {QUIZ_QUESTIONS.map((q, idx) => {
          const userAns = answers[idx];
          return (
            <Card key={idx} colors={colors}>
              <Text style={{ color: colors.text, fontWeight: "700", marginBottom: 8 }}>{q.question}</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
                {q.items.map(item => {
                  const isCorrect = q.correct.has(item.id);
                  const isSelected = userAns.includes(item.id);
                  return (
                    <View key={item.id} style={{ alignItems: "center", margin: 6 }}>
                      <FontAwesome5 name={item.icon} size={32} color={isCorrect ? 'green' : (isSelected ? 'red' : colors.muted)} />
                      <Text style={{ color: colors.text, fontSize: 12, maxWidth: 70, textAlign: 'center' }}>{item.label}</Text>
                    </View>
                  );
                })}
              </View>
            </Card>
          );
        })}
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: "800", fontSize: 18, marginBottom: 12 }}>{question.question}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {question.items.map(item => (
          <Pressable
            key={item.id}
            onPress={() => toggle(item.id)}
            style={{ padding: 12, borderRadius: 12, borderWidth: selected.includes(item.id) ? 2 : 1, borderColor: selected.includes(item.id) ? colors.primary : colors.border, alignItems: 'center', width: 80, margin: 6 }}
          >
            <FontAwesome5 name={item.icon} size={32} color={colors.text} />
            <Text style={{ color: colors.text, fontSize: 12, textAlign: 'center' }}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={nextQuestion} style={{ backgroundColor: colors.primary, padding: 12, borderRadius: 12, marginTop: 24, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '800' }}>{current === QUIZ_QUESTIONS.length - 1 ? 'Finalizar Quiz' : 'Próxima'}</Text>
      </Pressable>
    </ScrollView>
  );
};

// ====== TabBar ======
const TabBar = ({ current, onChange, colors }) => (
  <View style={{ flexDirection: 'row', backgroundColor: colors.tabBg, borderTopWidth: 1, borderColor: colors.border, borderRadius: 16, marginTop: 10, marginBottom: Platform.OS === 'web' ? 10 : 0, overflow: 'hidden' }}>
    {TABS.map((t, index) => {
      const active = current === t;
      return (
        <Pressable key={t} onPress={() => onChange(t)} style={({ pressed }) => ({ flex: 1, paddingVertical: 12, alignItems: 'center', backgroundColor: active ? colors.primary : 'transparent', opacity: pressed ? 0.8 : 1, borderLeftWidth: index !== 0 ? 1 : 0, borderLeftColor: colors.border, cursor: Platform.OS === 'web' ? 'pointer' : 'auto' })}>
          <Text style={{ color: active ? 'white' : colors.text, fontWeight: '800' }}>{t}</Text>
        </Pressable>
      );
    })}
  </View>
);

// ====== App ======
export default function App() {
  const { colors } = useTheme();
  const [tab, setTab] = useState('Informativo');
  const CurrentScreen = tab === 'Quiz' ? QuizScreen : InformativoScreen;

  return (
    <Container colors={colors}>
      <Header title='Museu da B3' colors={colors} />
      <View style={{ flex: 1 }}>
        <CurrentScreen colors={colors} />
      </View>
      <TabBar current={tab} onChange={setTab} colors={colors} />
    </Container>
  );
}
