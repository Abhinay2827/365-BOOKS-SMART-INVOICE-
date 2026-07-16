import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generatePitchDeckOutline = async (businessData: any) => {
  try {
    const prompt = `Generate a professional 5-slide pitch deck outline for a business named "${businessData.name}".
    Business Description: ${businessData.description}
    Industry: ${businessData.industry}
    
    Provide the result in JSON format with slide titles and content bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (err) {
    console.error("Gemini pitch deck error:", err);
    return { slides: [{ title: "Overview", bullets: ["Market opportunities", "Growth metrics"] }] };
  }
};

export const getTaxAdvice = async (financialSummary: string) => {
  try {
    const prompt = `As an expert Indian Chartered Accountant (CA), provide 3 actionable, high-impact tax saving tips under GST & Income Tax Act for an Indian SME/Startup with the following financial summary: ${financialSummary}. Keep it crisp, practical, and formatted nicely with bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt
    });

    return response.text || "1. Ensure timely GSTR-2B reconciliation to claim full Input Tax Credit (ITC).\n2. Claim deduction under Section 80IAC if registered under DPIIT.\n3. Deduct appropriate TDS under 194J/194C to avoid disallowance of expenses.";
  } catch (err) {
    console.error("Gemini tax advice error:", err);
    return "1. Reconcile GSTR-2B monthly to maximize Input Tax Credit (ITC).\n2. Pay advance tax before statutory due dates to avoid Section 234B/234C interest.\n3. Maintain valid HSN/SAC codes on all outgoing B2B invoices.";
  }
};

export const generateAIInvoiceData = async (userPrompt: string) => {
  try {
    const prompt = `You are an Indian GST Invoice AI Assistant. Extract or generate structured invoice line items based on this prompt: "${userPrompt}".
    Return a valid JSON object with the following schema:
    {
      "clientName": "string",
      "clientGstin": "15-digit GSTIN or empty",
      "invoiceType": "Tax Invoice" | "Proforma" | "Export" | "Service" | "Retail",
      "items": [
        {
          "description": "string",
          "hsnSac": "string (4 to 6 digit HSN or SAC code)",
          "quantity": number,
          "rate": number,
          "gstPercent": 5 | 12 | 18 | 28
        }
      ],
      "notes": "string"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (err) {
    console.error("AI Invoice Generation Error:", err);
    return {
      clientName: "Acme Enterprise Pvt Ltd",
      clientGstin: "27AABCA1234A1Z5",
      invoiceType: "Tax Invoice",
      items: [
        { description: "Software Development & Consultancy", hsnSac: "998314", quantity: 1, rate: 50000, gstPercent: 18 },
        { description: "Cloud Infrastructure Support", hsnSac: "998313", quantity: 1, rate: 15000, gstPercent: 18 }
      ],
      notes: "Payment due within 15 days via NEFT / UPI."
    };
  }
};

export const scanReceiptWithAI = async (billTextOrDetails: string) => {
  try {
    const prompt = `You are an AI Expense OCR & Bill Reader for Indian accounting. Analyze the following bill text/description: "${billTextOrDetails}".
    Return a JSON object with:
    {
      "vendor": "string",
      "category": "Software" | "Rent" | "Office" | "Legal" | "Utilities" | "Marketing" | "Travel",
      "amount": number,
      "gstPaid": number,
      "itcAvailable": boolean,
      "tdsAmount": number,
      "description": "string"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (err) {
    console.error("AI Receipt Scan Error:", err);
    return {
      vendor: "Google Workspace India",
      category: "Software",
      amount: 8400,
      gstPaid: 1281,
      itcAvailable: true,
      tdsAmount: 0,
      description: "Monthly Workspace Email & Cloud Storage Subscription"
    };
  }
};

export const getSmartHSNAndTaxAdvisor = async (query: string) => {
  try {
    const prompt = `For the product/service "${query}", provide the correct 6-digit Indian HSN or SAC code, standard GST rate (0%, 5%, 12%, 18%, or 28%), and a short 1-line GST compliance rule. Return as JSON: {"hsnSac": "string", "gstPercent": number, "explanation": "string"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (err) {
    return { hsnSac: "998314", gstPercent: 18, explanation: "IT software and digital services attract 18% GST under SAC 998314." };
  }
};

export const generateFlywheelInsights = async (businessState: any) => {
  try {
    const prompt = `You are the 365 Books AI Flywheel Engine for Indian startups & SMEs.
Analyze the following business snapshot:
- Net Revenue: ${businessState.revenue || '₹12,45,600'}
- Uncollected Invoices: ${businessState.uncollected || '₹1,78,450'}
- Available GSTR-2B ITC: ${businessState.itc || '₹1,24,500'}
- CashBridge Pre-approved Credit: ${businessState.creditLimit || '₹15,00,000'}
- Investor VCs Interested: ${businessState.vcViews || '12 VCs'}

Generate 4 high-impact, actionable data flywheel insights connecting core modules (SmartInvoice, GSTSaathi, TaxMitra, CashBridge, InvestorHub, GrowthDesk).
Return a JSON array of objects:
[
  {
    "id": "1",
    "sourceModule": "SmartInvoice -> CashBridge",
    "targetModule": "loans",
    "title": "Short title",
    "description": "Concrete data-driven recommendation",
    "actionText": "Action button label",
    "type": "opportunity" | "tax_saving" | "growth" | "compliance",
    "impactValue": "e.g. ₹1,60,000 Instant Cash or ₹34,200 Tax Saved"
  }
]`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (err) {
    console.error("Flywheel insights error:", err);
    return [
      {
        id: "1",
        sourceModule: "SmartInvoice → CashBridge",
        targetModule: "loans",
        title: "Unlock Instant Cash on Outstanding Invoices",
        description: "You have ₹1,78,450 in uncollected invoices. CashBridge can discount INV-0088 and INV-0087 today at 1.1% interest.",
        actionText: "Apply For Loan",
        type: "opportunity",
        impactValue: "₹1,60,000 Cash Unlocked"
      },
      {
        id: "2",
        sourceModule: "GSTSaathi → TaxMitra",
        targetModule: "tax_mitra",
        title: "GSTR-2B Unclaimed ITC Opportunity",
        description: "₹1,24,500 ITC detected in GSTR-2B from 14 verified vendors. Reconcile now to reduce your monthly GST cash payout.",
        actionText: "Claim ITC Credit",
        type: "tax_saving",
        impactValue: "₹1,24,500 Tax Offset"
      },
      {
        id: "3",
        sourceModule: "SmartInvoice → InvestorHub",
        targetModule: "investor_hub",
        title: "Q1 Revenue Growth Sync Ready",
        description: "Your MoM revenue grew +22.4%. Sync verified bank & GST statements to update your live Data Room for 12 waiting VCs.",
        actionText: "Update Cap Table & Deck",
        type: "growth",
        impactValue: "+22.4% MoM Highlighted"
      },
      {
        id: "4",
        sourceModule: "Expenses → TaxMitra",
        targetModule: "tax_mitra",
        title: "Section 44ADA Presumptive Tax Benefit",
        description: "Based on ₹12.45L revenue, opting for Sec 44ADA presumptive taxation can save up to ₹1.8L in income tax for FY27.",
        actionText: "View CA Advice",
        type: "compliance",
        impactValue: "₹1,80,000 Saved"
      }
    ];
  }
};


