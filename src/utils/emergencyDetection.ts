export interface Symptoms {
  fever: number;
  pulse: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  chestPain: boolean;
  breathingDifficulty: boolean;
  severeHeadache: boolean;
  unconsciousness: boolean;
  additionalSymptoms: string;
}

export interface EmergencyResult {
  isEmergency: boolean;
  severity: 'critical' | 'high' | 'moderate' | 'low';
  reasons: string[];
  firstAid: string[];
}

export function detectEmergency(symptoms: Symptoms): EmergencyResult {
  const reasons: string[] = [];
  const firstAid: string[] = [];
  let isEmergency = false;
  let severity: 'critical' | 'high' | 'moderate' | 'low' = 'low';

  if (symptoms.unconsciousness) {
    isEmergency = true;
    severity = 'critical';
    reasons.push('Patient is unconscious');
    firstAid.push('Call ambulance immediately - Dial 102 or 108');
    firstAid.push('Check for breathing and pulse');
    firstAid.push('Place in recovery position if breathing');
    firstAid.push('Start CPR if not breathing');
    return { isEmergency, severity, reasons, firstAid };
  }

  if (symptoms.chestPain) {
    isEmergency = true;
    severity = 'critical';
    reasons.push('Chest pain detected - possible cardiac emergency');
    firstAid.push('Call ambulance immediately');
    firstAid.push('Help patient sit in comfortable position');
    firstAid.push('Loosen tight clothing');
    firstAid.push('If patient has prescribed cardiac medication, help them take it');
  }

  if (symptoms.breathingDifficulty) {
    isEmergency = true;
    severity = severity === 'critical' ? 'critical' : 'high';
    reasons.push('Severe breathing difficulty');
    firstAid.push('Keep patient calm and in upright position');
    firstAid.push('Ensure fresh air circulation');
    firstAid.push('Call emergency services');
  }

  if (symptoms.fever >= 104) {
    isEmergency = true;
    severity = severity === 'critical' ? 'critical' : 'high';
    reasons.push(`Very high fever: ${symptoms.fever}°F`);
    firstAid.push('Remove excess clothing');
    firstAid.push('Apply cool cloth to forehead and neck');
    firstAid.push('Give fluids if conscious');
    firstAid.push('Seek immediate medical attention');
  }

  if (symptoms.pulse < 50 || symptoms.pulse > 120) {
    isEmergency = true;
    severity = severity === 'critical' ? 'critical' : 'high';
    reasons.push(`Abnormal pulse rate: ${symptoms.pulse} bpm`);
    firstAid.push('Keep patient calm and resting');
    firstAid.push('Monitor pulse continuously');
    firstAid.push('Seek immediate medical attention');
  }

  if (symptoms.bloodPressureSystolic >= 180 || symptoms.bloodPressureSystolic < 90) {
    isEmergency = true;
    severity = severity === 'critical' ? 'critical' : 'high';
    reasons.push(`Critical blood pressure: ${symptoms.bloodPressureSystolic}/${symptoms.bloodPressureDiastolic} mmHg`);
    firstAid.push('Help patient lie down in comfortable position');
    firstAid.push('Keep calm and avoid stress');
    firstAid.push('Call emergency services');
  }

  if (symptoms.severeHeadache) {
    if (severity === 'low') {
      severity = 'moderate';
    }
    reasons.push('Severe headache reported');
    firstAid.push('Rest in dark, quiet room');
    firstAid.push('Apply cold compress to forehead');
    firstAid.push('Stay hydrated');
    if (isEmergency) {
      firstAid.push('Seek immediate medical attention');
    }
  }

  if (!isEmergency) {
    if (symptoms.fever >= 100 && symptoms.fever < 104) {
      severity = 'moderate';
      reasons.push('Moderate fever detected');
      firstAid.push('Rest and stay hydrated');
      firstAid.push('Take paracetamol as per dosage');
      firstAid.push('Monitor temperature every 4 hours');
      firstAid.push('Consult doctor if fever persists beyond 3 days');
    } else {
      reasons.push('Vital signs appear normal');
      firstAid.push('Continue monitoring your health');
      firstAid.push('Rest well and stay hydrated');
      firstAid.push('Consult a doctor if symptoms worsen');
    }
  }

  return { isEmergency, severity, reasons, firstAid };
}
