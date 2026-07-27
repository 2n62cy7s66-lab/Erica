import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { school, grade, field, major } = req.body || {};

  if (!school || !grade || !field || !major) {
    return res.status(400).json({ error: '모든 입력 항목을 채워주세요.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ 
      error: 'GEMINI_API_KEY 환경변수가 설정되지 않았습니다. Vercel의 Environment Variables 설정을 확인해주세요.' 
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
너는 고등학생 맞춤형 학습 및 시간표 컨설턴트야.
다음 학생의 정보를 바탕으로 효율적이고 현실적인 일주일 시간표와 가이드라인을 제공해줘.

[학생 정보]
- 학교: ${school}
- 성적/학년 수준: ${grade}
- 희망 분야: ${field}
- 목표 학과: ${major}

[요구사항]
응답은 반드시 아래의 JSON 구조로만 작성해줘. 다른 인사말이나 마크다운 설명 없이 오직 JSON만 반환해.

{
  "schedule": [
    { "time": "08:00 - 09:00", "task": "등교 및 아침 자습" },
    { "time": "09:00 - 12:00", "task": "학교 정규 수업 (희망 분야 관련 과목 집중)" },
    { "time": "12:00 - 13:00", "task": "점심 식사 및 휴식" },
    { "time": "13:00 - 16:00", "task": "학교 정규 수업 및 탐구 활동" },
    { "time": "16:00 - 18:00", "task": "방과후 자습 (취약 과목 보완)" },
    { "time": "18:00 - 19:00", "task": "저녁 식사" },
    { "time": "19:00 - 21:00", "task": "목표 학과 관련 심화 탐구 및 독서" },
    { "time": "21:00 - 22:30", "task": "오늘 학습 복습 및 하루 정리" }
  ],
  "explanation": "학생의 희망 분야와 목표 학과에 맞춘 세부 학습 전략 설명"
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    const data = JSON.parse(text);

    return res.status(200).json(data);
  } catch (error) {
    console.error('Server Error:', error);
    return res.status(500).json({ 
      error: `오류 발생: ${error.message || '알 수 없는 서버 에러가 발생했습니다.'}` 
    });
  }
}
