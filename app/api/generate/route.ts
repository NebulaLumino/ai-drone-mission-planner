import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || '', baseURL: process.env.OPENAI_API_KEY ? undefined : 'https://api.deepseek.com/v1' });
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { droneType, missionObjective, flightArea, altitude, duration, weatherWindow, payload, regulatoryJurisdiction } = body;
    const prompt = `You are an expert drone operations planner and UAS regulatory specialist. Generate a comprehensive drone flight mission plan with airspace compliance.

## Mission Parameters
- Drone Type: ${droneType}
- Mission Objective: ${missionObjective}
- Flight Area: ${flightArea}
- Altitude: ${altitude}
- Duration: ${duration}
- Weather Window: ${weatherWindow}
- Payload: ${payload}
- Regulatory Jurisdiction: ${regulatoryJurisdiction}

Generate a detailed report with:
# 🚁 DRONE FLIGHT MISSION PLAN

## 1. Flight Plan with Waypoints
[Detailed waypoint list, coordinates, altitudes, speeds, leg distances]

## 2. Airspace Authorization Checklist
[NOTAM requirements, LAANC authorization, controlled airspace procedures, waiver needs]

## 3. Risk Assessment
[Hazard identification, mitigation measures, emergency procedures, operational risks]

## 4. Equipment Checklist
[Drone systems, communication equipment, safety gear, backup systems]

## 5. Emergency Procedures
[Lost link procedures, fly-away protocols, emergency landing zones, crash procedures]

## 6. Post-Flight Inspection Checklist
[Pre-return checklist, maintenance items, data backup, mission debrief guide]

Format as professional markdown.`;
    const model = process.env.OPENAI_API_KEY ? 'gpt-4o' : 'deepseek-chat';
    const completion = await openai.chat.completions.create({ model, messages: [{ role: 'user', content: prompt }], max_tokens: 3000 });
    return NextResponse.json({ report: completion.choices[0]?.message?.content || 'Error generating report.' });
  } catch (error: unknown) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 }); }
}
