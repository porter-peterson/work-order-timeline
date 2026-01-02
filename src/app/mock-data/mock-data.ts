import { WorkOrderDocument, WorkCenterDocument } from '../models/models';

export const WORK_CENTER_DOCUMENTS: WorkCenterDocument[]= [
  {
    docId: 'wc-metal',
    docType: 'workCenter',
    data: {
      name: 'Laser Cutting',
    },
  },
  {
    docId: 'wc-weld',
    docType: 'workCenter',
    data: {
      name: 'TIG Welding Bay',
    },
  },
  {
    docId: 'wc-plastic',
    docType: 'workCenter',
    data: {
      name: 'Injection Molding',
    },
  },
  {
    docId: 'wc-finish',
    docType: 'workCenter',
    data: {
      name: 'Surface Finishing & Polishing',
    },
  },
  {
    docId: 'wc-elec',
    docType: 'workCenter',
    data: {
      name: 'SMT Assembly Line',
    },
  },
];

export const WORK_ORDER_DOCUMENTS: WorkOrderDocument[]= [
  // --- PAST DATA (2025) - Mostly Complete/Blocked ---
  {
    docId: 'wo-1001-10',
    docType: 'workOrder',
    data: {
      name: 'Laser Cutting - Batch A',
      workCenterId: 'wc-metal',
      status: 'complete', // Changed from open
      startDate: '2025-12-01',
      endDate: '2025-12-02',
    },
  },
  {
    docId: 'wo-1001-20',
    docType: 'workOrder',
    data: {
      name: 'Welding - Batch A',
      workCenterId: 'wc-weld',
      status: 'complete', // Changed from in-progress
      startDate: '2025-12-03',
      endDate: '2025-12-05',
    },
  },
  {
    docId: 'wo-1002-10',
    docType: 'workOrder',
    data: {
      name: 'Injection Molding - Housing',
      workCenterId: 'wc-plastic',
      status: 'complete',
      startDate: '2025-12-10',
      endDate: '2025-12-12',
    },
  },
  {
    docId: 'wo-1002-20',
    docType: 'workOrder',
    data: {
      name: 'Surface Finishing - Housing',
      workCenterId: 'wc-finish',
      status: 'blocked',
      startDate: '2025-12-13',
      endDate: '2025-12-15',
    },
  },
  {
    docId: 'wo-1003-10',
    docType: 'workOrder',
    data: {
      name: 'PCB SMT Assembly',
      workCenterId: 'wc-elec',
      status: 'complete', // Changed from in-progress
      startDate: '2025-12-30',
      endDate: '2025-12-31',
    },
  },
  {
    docId: 'wo-1004-10',
    docType: 'workOrder',
    data: {
      name: 'Chassis Grinding',
      workCenterId: 'wc-metal',
      status: 'complete',
      startDate: '2025-11-20',
      endDate: '2025-11-21',
    },
  },
  {
    docId: 'wo-1006-10',
    docType: 'workOrder',
    data: {
      name: 'Custom Engraving',
      workCenterId: 'wc-metal',
      status: 'complete', // Changed from blocked
      startDate: '2025-12-28',
      endDate: '2025-12-29',
    },
  },

  // --- CURRENT / NEAR FUTURE DATA (Jan 2026) ---
  {
    docId: 'wo-1003-20',
    docType: 'workOrder',
    data: {
      name: 'Final Quality Inspection',
      workCenterId: 'wc-finish',
      status: 'in-progress', // Active now
      startDate: '2026-01-02',
      endDate: '2026-01-02',
    },
  },
  {
    docId: 'wo-2001-10',
    docType: 'workOrder',
    data: {
      name: 'Prototype Brackets - Run 1',
      workCenterId: 'wc-metal',
      status: 'blocked', // Issue on the line!
      startDate: '2026-01-03',
      endDate: '2026-01-04',
    },
  },
  {
    docId: 'wo-2003-10',
    docType: 'workOrder',
    data: {
      name: 'Sensor Housing Molding',
      workCenterId: 'wc-plastic',
      status: 'in-progress',
      startDate: '2026-01-02',
      endDate: '2026-01-05',
    },
  },
  {
    docId: 'wo-2004-10',
    docType: 'workOrder',
    data: {
      name: 'LED Array Assembly',
      workCenterId: 'wc-elec',
      status: 'open',
      startDate: '2026-01-03',
      endDate: '2026-01-03',
    },
  },
  {
    docId: 'wo-2002-10',
    docType: 'workOrder',
    data: {
      name: 'Control Panel Welding',
      workCenterId: 'wc-weld',
      status: 'open',
      startDate: '2026-01-04',
      endDate: '2026-01-06',
    },
  },
  {
    docId: 'wo-1005-10',
    docType: 'workOrder',
    data: {
      name: 'Powder Coating',
      workCenterId: 'wc-finish',
      status: 'open',
      startDate: '2026-01-05',
      endDate: '2026-01-07',
    },
  },
  {
    docId: 'wo-1007-10',
    docType: 'workOrder',
    data: {
      name: 'Packaging and Labeling',
      workCenterId: 'wc-finish',
      status: 'open',
      startDate: '2026-01-10',
      endDate: '2026-01-10',
    },
  },

  // --- FUTURE DATA (Mid-Late Jan/Feb 2026) ---
  {
    docId: 'wo-2005-10',
    docType: 'workOrder',
    data: {
      name: 'Heavy Duty Frame Cut',
      workCenterId: 'wc-metal',
      status: 'open',
      startDate: '2026-01-12',
      endDate: '2026-01-15',
    },
  },
  {
    docId: 'wo-2006-10',
    docType: 'workOrder',
    data: {
      name: 'Frame TIG Welding',
      workCenterId: 'wc-weld',
      status: 'open',
      startDate: '2026-01-16',
      endDate: '2026-01-18',
    },
  },
  {
    docId: 'wo-2007-10',
    docType: 'workOrder',
    data: {
      name: 'Internal Gears Molding',
      workCenterId: 'wc-plastic',
      status: 'open',
      startDate: '2026-01-15',
      endDate: '2026-01-16',
    },
  },
  {
    docId: 'wo-2008-10',
    docType: 'workOrder',
    data: {
      name: 'Gear Polishing',
      workCenterId: 'wc-finish',
      status: 'open',
      startDate: '2026-01-17',
      endDate: '2026-01-18',
    },
  },
  {
    docId: 'wo-2009-10',
    docType: 'workOrder',
    data: {
      name: 'Main Board SMT',
      workCenterId: 'wc-elec',
      status: 'open',
      startDate: '2026-01-20',
      endDate: '2026-01-22',
    },
  },
  {
    docId: 'wo-2010-10',
    docType: 'workOrder',
    data: {
      name: 'Enclosure Polishing',
      workCenterId: 'wc-finish',
      status: 'open',
      startDate: '2026-01-25',
      endDate: '2026-01-27',
    },
  },
  {
    docId: 'wo-2011-10',
    docType: 'workOrder',
    data: {
      name: 'Sheet Metal Folding',
      workCenterId: 'wc-metal',
      status: 'open',
      startDate: '2026-02-01',
      endDate: '2026-02-03',
    },
  },
  {
    docId: 'wo-2012-10',
    docType: 'workOrder',
    data: {
      name: 'Pipe Welding - Batch B',
      workCenterId: 'wc-weld',
      status: 'open',
      startDate: '2026-02-05',
      endDate: '2026-02-08',
    },
  },
  {
    docId: 'wo-2013-10',
    docType: 'workOrder',
    data: {
      name: 'Connector Molding',
      workCenterId: 'wc-plastic',
      status: 'open',
      startDate: '2026-02-10',
      endDate: '2026-02-11',
    },
  },
  {
    docId: 'wo-2014-10',
    docType: 'workOrder',
    data: {
      name: 'Daughter Board Assembly',
      workCenterId: 'wc-elec',
      status: 'open',
      startDate: '2026-02-15',
      endDate: '2026-02-16',
    },
  },
  {
    docId: 'wo-2015-10',
    docType: 'workOrder',
    data: {
      name: 'Final Coating - Batch B',
      workCenterId: 'wc-finish',
      status: 'open',
      startDate: '2026-02-20',
      endDate: '2026-02-22',
    },
  },
];