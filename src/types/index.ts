export type UserRole = 
  | 'SUPERVISOR_TERRENO' 
  | 'ADMINISTRADOR_CONTRATO' 
  | 'ITO_MANDANTE' 
  | 'SUPER_ADMIN'
  | 'CLIENTE_VISUALIZADOR';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  tenantId?: string;
  contractId?: string;
  active: boolean;
  avatarColor?: string;
  lastLogin?: string;
  permissions?: string[];
  permissionProfileId?: string;
  accessScope?: 'TENANT' | 'CONTRACT';
  allowedAreaIds?: string[];
}

export interface ShiftType {
  id: string;
  name: string;
  code: string;
  startTime: string;
  endTime: string;
  colorHex: string;
  breakHours?: number;
  latenessToleranceMinutes?: number;
}

export type WorkOrderStatus = 
  | 'PROGRAMADO' 
  | 'EN_EJECUCION' 
  | 'EN_PROCESO'
  | 'PENDIENTE_APROBACION_ITO' 
  | 'APROBADO_MANDANTE' 
  | 'RECHAZADO_CONTINGENCIA' 
  | 'CONTINGENCIA'
  | 'COMPLETADO';

export interface CustomColumn {
  id: string;
  name: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
}

export type TaskType = 'PLANIFICADO' | 'MANTENIMIENTO_PROGRAMADO' | 'EMERGENTE';

export const ACTIVE_STAFFING_TYPES = ['Base', 'SPOT'] as const;
export const STAFFING_TYPES = [...ACTIVE_STAFFING_TYPES, 'Spot13P', 'Spot72P', 'AAP'] as const;
export type StaffingType = (typeof STAFFING_TYPES)[number];

export interface WorkOrder {
  revision?: string;
  contractId?: string;
  hasBeforeEvidence?: boolean;
  hasAfterEvidence?: boolean;
  createdById?: string;
  authorSource?: 'audit';
  authorAuditId?: string;
  createdByName?: string;
  createdAt?: string; // ISO instant captured at entry, including offline entry
  updatedById?: string;
  updatedByName?: string;
  updatedAt?: string;
  responsibleSupervisorId?: string;
  responsibleSupervisorName?: string;
  approvedAt?: string;
  approvedById?: string;
  staffingType?: StaffingType;
  machineStaffingType?: StaffingType;
  id: string;
  tenantId?: string;
  semana: number;
  dia: string;
  sapCode: string; // N° OT / SAP
  equipoCorrea: string; // Equipo / Sector
  operationDetail: string; // Operación / Detalle
  headcount: number;
  estimatedHours: number;
  realHours: number;
  shiftId: string; // Dynamic shift reference
  shiftName: string;
  vehiclePatent?: string; // Patente / Vehículo
  status: WorkOrderStatus;
  contingencyReason?: string;
  imageBeforeUrl?: string;
  imageAfterUrl?: string;
  customValues?: Record<string, string>;
  
  // ITO Mandante Sign-off & Digital Signature fields
  itoApprovalDate?: string;
  itoApproverName?: string;
  itoComments?: string;
  itoSignatureDataUrl?: string; // Digital signature image data URL
  beforePhotoUrl?: string;
  afterPhotoUrl?: string;
  areaId?: string;
  areaName?: string;
  sectorId?: string;
  sectorName?: string;
  equipmentId?: string;
  equipmentName?: string;
  subSectorId?: string;
  subSectorName?: string;
  selectedSubSectorIds?: string[];
  selectedSubSectorNames?: string[];
  hasManualLabor?: boolean;
  hasEquipment?: boolean;
  taskType?: 'PLANIFICADO' | 'MANTENIMIENTO_PROGRAMADO' | 'EMERGENTE';
  cubicMetersRemoved?: number;
  manualM3?: number;
  machineryM3?: number;
  headcountBasis?: 'HH_DIV_9';
  reportedRealHours?: number;
  reportedHeadcount?: number;
  reportingAllocation?: {
    allocatedHeadcount: number;
    allocatedRealHours: number;
    allocatedMachineHours: number;
    allocatedCubicMetersRemoved: number;
    allocatedFleetTripsCount: number;
  };
  fleetTripsCount?: number;
  bucketCapacityM3?: number;
  machineHours?: number; // Horas Máquina (HM) (por equipo)
  waterVolumeM3?: number; // Recurso Hídrico Utilizado (m³)
  executionDate?: string; // Fecha de Ejecución (YYYY-MM-DD)
}

export type MetricType = 'VOLUME_M3' | 'WATER_M3' | 'RESOURCE_HOURS' | 'OT_COUNT';

export interface AuditLogEntry {
  userId?: string;
  recordedAt?: string;
  id: string;
  tenantId?: string;
  timestamp: string;
  userName: string;
  userRole: UserRole;
  action: 'CREACION' | 'EDICION' | 'CAMBIO_ESTADO' | 'APROBACION_ITO' | 'RECHAZO_ITO' | 'ELIMINACION' | 'RESET';
  entityName: string;
  entityId: string;
  details: string;
  diffSummary?: string;
}

export interface PlantArea {
  id: string;
  name: string;
  code: string;
}

export interface Sector {
  id: string;
  areaId?: string;
  areaName?: string;
  name: string;
  code: string;
  description?: string;
}

export interface PlantEquipment {
  id: string;
  sectorId?: string;
  sectorName?: string;
  name: string;
  code: string;
}

export interface SubSector {
  id: string;
  tenantId?: string;
  areaId?: string;
  nameKey?: string;
  createdById?: string;
  createdByName?: string;
  creationSource?: 'wizard';
  auditId?: string;
  sectorId?: string;
  sectorName?: string;
  equipmentId?: string;
  equipmentName?: string;
  name: string;
  code: string;
}

export interface Machine {
  id: string;
  name: string;
  patent: string;
  type?: string;
  capacity?: string;
  capacityM3?: number;
  status: 'DISPONIBLE' | 'MANTENCION' | 'FUERA_SERVICIO';
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  shiftId?: string;
  shiftName?: string;
  rut?: string;
  rutDni?: string;
  drivingLicenseType?: string;
  examExpiryDate?: string;
  active?: boolean;
}

export interface ContingencyReasonConfig {
  id: string;
  code: string;
  name: string;
  category: string;
  absorbedBy?: 'MANDANTE' | 'CONTRATISTA';
}

export interface ClientContract {
  id: string;
  clientName: string; // Ej: Minera Escondida, Codelco, CMZ
  contractNumber: string;
  siteLocation: string;
  contractAdminName?: string;
  contractAdminEmail?: string;
  startDate?: string;
  endDate?: string;
  costCenter?: string;
  clientLogoUrl?: string;
  active: boolean;
}

export interface ManualLaborConfig {
  wheelbarrowsPerDay: number;
  effectiveHoursPerDay: number;
  wheelbarrowCapacityM3: number;
}

export interface WhiteLabelConfig {
  companyName: string;
  companyLogoUrl?: string;
  brandBadgeText: string;
  primaryColor: string;
  actionColor: string;
  tableHeaderColor: string;
  headerTitle: string;
  targetAdherence: number;
  enablePhotoEvidence: boolean;
  manualLaborConfig?: ManualLaborConfig;
  columnLabels: {
    semana: string;
    dia: string;
    sapCode: string;
    equipoCorrea: string;
    operationDetail: string;
    vehiclePatent: string;
    headcount: string;
    estimatedHours: string;
    realHours: string;
    status: string;
  };
  customColumns: CustomColumn[];
}

export interface PersonnelMember {
  id: string;
  tenantId?: string;
  nombre: string;
  rut?: string;
  grupo: 'A' | 'B' | 'AMBOS';
  tipo: 'PLANTA' | 'SPOT';
  estado: 'Activo' | 'Inactivo';
  cargoBaseId?: string;
  cargoBaseName?: string;
}

export interface CargoConfig {
  id: string;
  tenantId?: string;
  nombre: string;
  code?: string;
  restrictedAreaIds?: string[];
}

export interface AreaCargoTarget {
  id: string;
  areaId: string;
  cargoId: string;
  cantidad: number;
  equipoId?: string;
}

export interface CoverageArea {
  id: string;
  tenantId?: string;
  name: string;
  code: string;
  turnoId: 't_dia' | 't_noche' | 't_ambos' | 't_4x3';
  orden: number;
}

export interface DailyPersonnelAssignment {
  id: string;
  tenantId?: string;
  areaId: string;
  cargoReqId?: string;
  cargoId: string;
  cargoName: string;
  slotIndex: number;
  fecha: string;
  grupo: 'A' | 'B';
  shiftId: string;
  personId: string;
  personName: string;
  personSource?: 'ROSTER' | 'MANUAL_ENTRY';
  userEmail?: string;
  createdAt?: string;
}
