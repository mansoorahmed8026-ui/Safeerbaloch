import { Appointment } from '../types';

export function cleanPhoneForWhatsApp(whatsappNum: string): string {
  return whatsappNum.replace(/[^0-9]/g, '');
}

export function generateWhatsAppBookingUrl(
  whatsappNum: string,
  doctorName: string,
  appDetails?: Partial<Appointment>
): string {
  const cleanNum = cleanPhoneForWhatsApp(whatsappNum);

  const message = `Hello ${doctorName}, I would like to book a speech therapy appointment.

Patient Name: ${appDetails?.patientName || ''}
Age: ${appDetails?.age || ''}
Preferred Date: ${appDetails?.preferredDate || ''}
Preferred Time: ${appDetails?.preferredTime || ''}
Service: ${appDetails?.serviceRequired || 'Speech & Language Assessment'}
Consultation Type: ${appDetails?.consultationType || 'In-Person'}
City: ${appDetails?.city || ''}${appDetails?.additionalMessage ? `\nNotes: ${appDetails.additionalMessage}` : ''}`;

  return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
}

export function generateWhatsAppDirectChatUrl(
  whatsappNum: string,
  doctorName: string,
  customIntro?: string
): string {
  const cleanNum = cleanPhoneForWhatsApp(whatsappNum);
  const text = customIntro || `Hello ${doctorName}, I have an inquiry regarding speech therapy sessions at your clinic in Mansehra.`;
  return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
}
