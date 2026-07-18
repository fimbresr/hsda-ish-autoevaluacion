const makeItems = (prefix, component, section, labels, notApplicableAllowed = false) => labels.map((label, index) => ({
  id: `${prefix}-${String(index + 1).padStart(2, '0')}`,
  component,
  section,
  label,
  notApplicableAllowed,
  criterion: 'Califique con evidencia verificable conforme a la Cédula para el diagnóstico de Hospital Seguro (NOM-016-SSA3-2012).',
}));

const structural = makeItems('E', 'structural', '2. Seguridad estructural', [
  'Daños estructurales previos por fenómenos naturales',
  'Reparación o construcción con estándares actuales',
  'Remodelación o adaptación del hospital',
  'Calidad de la construcción',
  'Materiales de construcción de la estructura',
  'Interacción de elementos no estructurales con la estructura',
  'Proximidad de edificios',
  'Redundancia estructural',
  'Detallamiento estructural y conexiones',
  'Seguridad de fundaciones o cimientos',
  'Irregularidades en planta',
  'Irregularidades en elevación',
  'Adecuación estructural a fenómenos',
]);

const electrical = [
  'Generador para la demanda del hospital', 'Pruebas regulares del generador en áreas críticas',
  'Protección del generador ante fenómenos naturales', 'Seguridad de canalizaciones eléctricas',
  'Redundancia del suministro eléctrico', 'Tablero de control, sobrecarga y cableado protegido',
  'Iluminación en sitios clave del hospital', 'Sistemas eléctricos externos dentro del perímetro',
];
const telecommunications = [
  'Estado técnico de antenas y soportes', 'Estado de conexiones y cables de comunicaciones',
  'Sistema de comunicación alterno', 'Anclajes de equipos y soportes de cables',
  'Sistemas de telecomunicaciones externos', 'Local apropiado para telecomunicaciones',
  'Seguridad del sistema público de comunicaciones',
];
const water = [
  'Reserva de agua para 72 horas', 'Depósito de agua protegido', 'Abastecimiento alterno de agua',
  'Seguridad de válvulas, tuberías y uniones de agua', 'Bombeo con redundancia',
];
const fuel = [
  'Reserva de combustible para cinco días', 'Anclaje y protección de tanques o cilindros de combustible',
  'Ubicación segura de depósitos de combustible', 'Distribución de combustible: válvulas, tuberías y uniones',
];
const medicalGases = [
  'Almacenaje de gases medicinales para 15 días', 'Anclaje de cilindros y equipos de gases medicinales',
  'Fuentes alternas de gases medicinales', 'Ubicación de recintos de gases medicinales',
  'Distribución de gases: válvulas, tuberías y uniones', 'Protección de tanques, cilindros y equipos',
  'Seguridad de los recintos de gases medicinales',
];
const sanitation = [
  'Red de drenaje y aguas residuales', 'Válvulas y uniones del sistema sanitario',
  'Protección de registros y colectores', 'Sistema alterno de disposición de aguas residuales',
  'Manejo seguro de residuos sólidos', 'Accesibilidad para recolección de residuos',
];
const airConditioning = [
  'Soportes de ductos y pasos por juntas de dilatación', 'Tuberías, uniones y válvulas',
  'Anclajes de equipos de calefacción o agua caliente', 'Anclajes de equipos de aire acondicionado',
  'Ubicación de recintos de climatización', 'Seguridad de recintos de climatización',
  'Funcionamiento de caldera, aire acondicionado y extractores',
];
const office = ['Anclajes de estantería y seguridad de contenidos', 'Computadoras e impresoras con seguro', 'Mobiliario de oficina y otros equipos'];
const medicalEquipment = [
  'Equipo fijo de quirófano y recuperación', 'Equipo fijo de imagenología', 'Equipo médico de laboratorios',
  'Equipo médico de emergencia', 'Equipo médico de cuidados intensivos', 'Equipo médico de farmacia',
  'Equipo médico de esterilización', 'Equipo médico de neonatología', 'Equipo médico de unidad de quemados',
  'Equipo médico de radioterapia o medicina nuclear', 'Equipo médico de otros servicios',
  'Estantería y contenidos médicos',
];
const architecture = [
  'Puertas o entradas', 'Ventanales', 'Otros elementos de cierre externo', 'Techumbres o cubiertas',
  'Parapetos', 'Cercos y cierres', 'Elementos perimetrales', 'Circulaciones externas',
  'Circulaciones internas', 'Particiones o divisiones internas', 'Cielos falsos o rasos',
  'Sistema de iluminación', 'Sistema de protección contra fuego', 'Ascensores', 'Escaleras',
  'Cubiertas de piso', 'Acceso al hospital', 'Otros elementos arquitectónicos',
];

const nonStructural = [
  ...makeItems('NE', 'nonStructural', '3.3.1 Líneas vitales: sistema eléctrico', electrical),
  ...makeItems('NE-T', 'nonStructural', '3.3.1 Líneas vitales: telecomunicaciones', telecommunications),
  ...makeItems('NE-A', 'nonStructural', '3.3.1 Líneas vitales: agua', water),
  ...makeItems('NE-C', 'nonStructural', '3.3.1 Líneas vitales: combustible', fuel),
  ...makeItems('NE-G', 'nonStructural', '3.3.1 Líneas vitales: gases medicinales', medicalGases),
  ...makeItems('NE-S', 'nonStructural', '3.3.1 Líneas vitales: saneamiento', sanitation),
  ...makeItems('NE-H', 'nonStructural', '3.3.2 Climatización en áreas críticas', airConditioning),
  ...makeItems('NE-O', 'nonStructural', '3.3.3 Mobiliario y equipo de oficina', office),
  ...makeItems('NE-M', 'nonStructural', '3.3.4 Equipo médico, laboratorio y suministros', medicalEquipment, true),
  ...makeItems('NE-Q', 'nonStructural', '3.3.5 Elementos arquitectónicos', architecture),
];

const committee = [
  'Comité Hospitalario para Desastres constituido', 'Centro de Operaciones de Emergencia Hospitalaria',
  'Funciones y responsabilidades del comité', 'Capacitación del comité', 'Sistema de comunicación del comité',
  'Directorio actualizado de integrantes', 'Coordinación con autoridades externas',
];
const operatingPlan = [
  'Plan operativo hospitalario para desastres', 'Activación y desactivación del plan',
  'Previsiones administrativas especiales', 'Recursos financieros para emergencias',
  'Habilitación de espacios y camas adicionales', 'Admisión y TRIAGE en emergencias',
  'Expansión de urgencias y áreas críticas', 'Protección de expedientes clínicos',
  'Inspección de seguridad por autoridad competente', 'Vigilancia epidemiológica intrahospitalaria',
  'Sitio temporal para cadáveres y medicina forense', 'TRIAGE, reanimación, estabilización y tratamiento',
  'Transporte y soporte logístico', 'Raciones alimenticias para personal',
  'Asignación de funciones al personal movilizado', 'Bienestar del personal adicional',
  'Vinculación con el plan local de emergencias', 'Censo de pacientes admitidos y referidos',
  'Referencia y contrarreferencia', 'Información al público y prensa',
  'Respuesta en turnos nocturnos, fines de semana y feriados', 'Ejercicios de simulación o simulacros',
];
const contingency = [
  'Tsunamis, volcanes y deslizamientos', 'Crisis sociales y terrorismo', 'Inundaciones y huracanes',
  'Incendios y explosiones', 'Sustancias químicas y radiaciones ionizantes',
  'Agentes con potencial epidémico', 'Atención psicosocial', 'Control de infecciones intrahospitalarias',
];
const continuity = [
  'Energía eléctrica y plantas auxiliares', 'Agua potable', 'Reserva de combustible', 'Gases medicinales',
  'Sistemas habituales y alternos de comunicación', 'Sistemas de aguas residuales',
  'Manejo de residuos sólidos', 'Mantenimiento del sistema contra incendios',
];
const supplies = [
  'Medicamentos', 'Material de curación e insumos', 'Instrumental', 'Gases medicinales',
  'Ventilación asistida', 'Equipos electromédicos', 'Equipos para soporte de vida',
  'Equipo de protección personal para epidemias', 'Carro de paro cardiorrespiratorio',
  'Tarjetas de TRIAGE e implementos para víctimas en masa',
];

const functional = [
  ...makeItems('CF-C', 'functional', '4.3.1 Comité Hospitalario para Desastres', committee),
  ...makeItems('CF-P', 'functional', '4.3.2 Plan operativo para desastres', operatingPlan),
  ...makeItems('CF-T', 'functional', '4.3.3 Planes de contingencia', contingency),
  ...makeItems('CF-M', 'functional', '4.3.4 Continuidad de servicios vitales', continuity),
  ...makeItems('CF-I', 'functional', '4.3.5 Medicamentos, insumos, instrumental y equipo', supplies),
];

export const reactives = Object.freeze([...structural, ...nonStructural, ...functional]);

if (structural.length !== 13 || nonStructural.length !== 77 || functional.length !== 55 || reactives.length !== 145) {
  throw new Error('La cédula debe contener 13 reactivos estructurales, 77 no estructurales y 55 funcionales.');
}
