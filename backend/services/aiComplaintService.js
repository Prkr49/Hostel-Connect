const { GoogleGenAI } = require("@google/genai");
const {
  AI_CATEGORIES,
  AI_PRIORITIES,
  validateAiAnalysis
} = require("../utils/aiAnalysis");

const MODEL =
  process.env.GEMINI_MODEL || "gemini-3.6-flash";

let ai;

const getAiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  if (!ai) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });
  }

  return ai;
};

const buildPrompt = ({ title, description }) => `
You are the AI complaint classification system for
HostelConnect, a hostel grievance management platform.

Analyze ONLY the title and description of the student's
complaint. Return a single JSON object matching the schema.

ALLOWED CATEGORIES (use exactly one):
- plumbing: taps, pipes, leaks, drains, toilets, water supply
- electrical: lights, fans, sockets, wiring, power, appliances
- cleaning: garbage, dust, floors, washrooms, pest issues
- internet: Wi-Fi, connectivity, speed, network outages
- maintenance: doors, windows, locks, walls, roofs, general repairs
- furniture: beds, chairs, tables, cupboards, mattresses
- other: anything that does not fit the categories above

ALLOWED PRIORITIES (use exactly one): critical, high, medium, low

PRIORITY RULES (apply in order; safety always wins):

1. CRITICAL - Immediate danger to life, safety or dignity:
   - Fire, smoke, gas leak, or burning smell
   - Exposed live wires, sparks, electric shock, or risk of electrocution
   - Structural collapse, unsafe balcony/ceiling, or blocked emergency exit
   - Physical violence, threats, intimidation, harassment, or ragging
   - No access to essential drinking water
   - Serious security breach or an intruder in the hostel

2. HIGH - Major disruption or essential facility failure
   that needs prompt attention but is not an immediate danger:
   - Major water leakage, flooding, or burst pipe
   - Full power outage or failure of essential lighting
   - Broken toilet/washroom or severe sanitation failure
   - Broken main entrance door/lock or significant security weakness
   - Complete internet outage affecting many students

3. MEDIUM - Partial functionality issue with no safety risk:
   - Single fan, light, or socket not working
   - Minor plumbing leak or slow drain
   - Broken bed, chair, table, or cupboard
   - Slow or intermittent internet

4. LOW - Cosmetic, minor, or non-urgent matters:
   - Minor cleanliness issue
   - Cosmetic damage or general suggestion
   - Non-urgent request

RULES:
1. Use only the allowed categories and priorities.
2. If the complaint describes an urgent safety issue,
   assign critical regardless of the category.
3. Do not infer the student's identity or generate personal
   information.
4. Do not assume facts that are not in the complaint.
5. summary: one short, factual sentence describing the issue.
6. priorityReason: one short sentence explaining the assigned
   priority based on urgency, safety, and potential harm.
7. suggestedAction: one concrete action for the hostel admin.

STUDENT COMPLAINT:

Title:
${title || ""}

Description:
${description || ""}
`;

const analyzeComplaint = async ({ title, description }) => {
  const response = await getAiClient().models.generateContent({
    model: MODEL,
    contents: buildPrompt({ title, description }),
    config: {
      responseMimeType: "application/json",
      httpOptions: {
        timeout: 8000
      },
      responseSchema: {
        type: "object",
        properties: {
          category: {
            type: "string",
            enum: AI_CATEGORIES
          },
          priority: {
            type: "string",
            enum: AI_PRIORITIES
          },
          summary: {
            type: "string"
          },
          priorityReason: {
            type: "string"
          },
          suggestedAction: {
            type: "string"
          }
        },
        required: [
          "category",
          "priority",
          "summary",
          "priorityReason",
          "suggestedAction"
        ]
      }
    }
  });

  let result;

  try {
    result = JSON.parse(response.text);
  } catch (error) {
    console.error("Raw Gemini response:", response.text);
    throw new Error("Gemini returned invalid JSON");
  }

  return validateAiAnalysis(result);
};

module.exports = {
  analyzeComplaint,
  buildPrompt
};
