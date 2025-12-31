export const WORK_ORDERS = [
  [
    {
      docId: 'wo-1001-10',
      docType: 'workOrder',
      data: {
        name: 'Laser Cutting - Batch A',
        workCenterId: 'wc-metal-01',
        status: 'complete',
        startDate: '2025-12-01',
        endDate: '2025-12-02',
      },
    },
    {
      docId: 'wo-1001-20',
      docType: 'workOrder',
      data: {
        name: 'Welding - Batch A',
        workCenterId: 'wc-weld-05',
        status: 'in-progress',
        startDate: '2025-12-03',
        endDate: '2025-12-05',
      },
    },
    {
      docId: 'wo-1002-10',
      docType: 'workOrder',
      data: {
        name: 'Injection Molding - Housing',
        workCenterId: 'wc-plastic-02',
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
        workCenterId: 'wc-finish-01',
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
        workCenterId: 'wc-elec-03',
        status: 'in-progress',
        startDate: '2025-12-30',
        endDate: '2025-12-31',
      },
    },
    {
      docId: 'wo-1003-20',
      docType: 'workOrder',
      data: {
        name: 'Final Quality Inspection',
        workCenterId: 'wc-qa-01',
        status: 'open',
        startDate: '2026-01-02',
        endDate: '2026-01-02',
      },
    },
    {
      docId: 'wo-1004-10',
      docType: 'workOrder',
      data: {
        name: 'Chassis Grinding',
        workCenterId: 'wc-metal-02',
        status: 'complete',
        startDate: '2025-11-20',
        endDate: '2025-11-21',
      },
    },
    {
      docId: 'wo-1005-10',
      docType: 'workOrder',
      data: {
        name: 'Powder Coating',
        workCenterId: 'wc-paint-01',
        status: 'open',
        startDate: '2026-01-05',
        endDate: '2026-01-07',
      },
    },
    {
      docId: 'wo-1006-10',
      docType: 'workOrder',
      data: {
        name: 'Custom Engraving',
        workCenterId: 'wc-laser-02',
        status: 'blocked',
        startDate: '2025-12-28',
        endDate: '2025-12-29',
      },
    },
    {
      docId: 'wo-1007-10',
      docType: 'workOrder',
      data: {
        name: 'Packaging and Labeling',
        workCenterId: 'wc-pack-01',
        status: 'open',
        startDate: '2026-01-10',
        endDate: '2026-01-10',
      },
    },
  ],
];

export const WORK_CENTERS = [
  [
    {
      docId: 'wc-metal-01',
      docType: 'workCenter',
      data: {
        name: 'Laser Cutting Station 01',
      },
    },
    {
      docId: 'wc-weld-05',
      docType: 'workCenter',
      data: {
        name: 'TIG Welding Bay 05',
      },
    },
    {
      docId: 'wc-plastic-02',
      docType: 'workCenter',
      data: {
        name: 'Injection Molding Line 2',
      },
    },
    {
      docId: 'wc-finish-01',
      docType: 'workCenter',
      data: {
        name: 'Surface Finishing & Polishing',
      },
    },
    {
      docId: 'wc-elec-03',
      docType: 'workCenter',
      data: {
        name: 'SMT Assembly Line 3',
      },
    },
  ],
];
