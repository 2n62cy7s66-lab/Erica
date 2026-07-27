# 📘 고등학생 AI 맞춤 시간표 웹앱 (에러 수정 버전)

### 🛠 주요 수정 내용
1. **ES Module 호환성 추가**: `package.json`에 `"type": "module"`을 명시하여 Vercel에서 ESM 패키지(`@google/genai`) 파싱 오류가 발생하는 것을 해결했습니다.
2. **JSON 응답 강제 설정**: Gemini API 호출 시 `responseMimeType: 'application/json'` 옵션을 추가하여 AI 응답 파싱 에러를 근본적으로 차단했습니다.
3. **디버깅 에러 메시지 세분화**: 서버 및 API 키 설정 관련 오류 발생 시 구체적인 메시지를 반환하도록 개선했습니다.

---

### 🚀 Vercel 배포 및 재배포 주의사항
1. 압축을 해제한 코드를 GitHub에 업로드/커밋합니다.
2. Vercel 프로젝트의 **Settings > Environment Variables**에서 `GEMINI_API_KEY` 환경변수가 제대로 등록되어 있는지 확인합니다.
3. **중요**: 환경변수를 새로 등록하거나 변경한 경우, Vercel **Deployments** 탭에서 최신 배포 항목의 `...` 버튼을 눌러 **Redeploy**를 수행해야 설정이 반영됩니다.
