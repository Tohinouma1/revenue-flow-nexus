# Inventory & Sales Management System Plan

Build a comprehensive inventory management and sales application with performance analysis, role-based access control (RBAC), and CSV import/export capabilities.

## Scope Summary
- **Inventory Management**: Add, modify, and track products.
- **Sales Tracking**: Record transactions and manage sales history.
- **Performance Analysis**: Dashboard with charts and metrics.
- **Access Control**: Role-based access (e.g., Admin, Staff).
- **Data Operations**: CSV import/export for product data.
- **Currency**: XOF (West African CFA franc) integration.
- **Persistence**: Client-side storage (localStorage) for this session (No Supabase).

## Affected Areas
- **Frontend**: New UI components for dashboard, inventory, sales, and settings.
- **State Management**: React state + localStorage for data persistence.
- **Utils**: CSV parser/exporter and XOF formatting logic.
- **Navigation**: Multi-page/tabbed layout for different modules.

## Assumptions & Open Questions
- **Assumption**: Roles will be simulated locally. Admin has full access; Staff has restricted access.
- **Assumption**: Initial data will be seeded via a constant or empty.
- **Question**: Are there specific CSV headers required for import? (Will default to standard: name, category, price, stock, sku).

## Phases

### Phase 1: Core Foundation & Types
- Define TypeScript interfaces for Product, Sale, User, and Role.
- Set up currency formatting utility for XOF.
- **Owner**: `frontend_engineer`

### Phase 2: Inventory Module
- Create inventory table with search and filters.
- Build "Add/Edit Product" modals/forms.
- Implement CSV Import/Export logic.
- **Owner**: `frontend_engineer`

### Phase 3: Sales & Transactions
- Build a "Point of Sale" (POS) interface or simple sale entry form.
- Transaction history view.
- Stock adjustment logic (decrement stock on sale).
- **Owner**: `frontend_engineer`

### Phase 4: Analytics Dashboard
- Dashboard page with summary metrics (Total Sales, Stock Value, Low Stock Alerts).
- Performance charts using `recharts` or similar (Sales over time, Top Products).
- **Owner**: `frontend_engineer`

### Phase 5: RBAC & Final Polishing
- Implement local role switching (for demo/testing).
- Apply conditional rendering based on current user role.
- Final UI/UX refinements and responsive testing.
- **Owner**: `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire application structure and modules.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4, 5
- **Scope:** Create a complete inventory management system with sales, analytics, and RBAC simulation using localStorage.
- **Files:**
  - `src/types/index.ts`: Data models.
  - `src/lib/utils.ts`: XOF formatting and CSV helpers.
  - `src/components/inventory/*`: Inventory management components.
  - `src/components/sales/*`: Sales and history components.
  - `src/components/dashboard/*`: Analytics and charts.
  - `src/App.tsx`: Main navigation and layout.
- **Depends on:** none
- **Acceptance criteria:**
  - Can add/edit products.
  - Can record a sale which reduces stock.
  - CSV export generates a valid file with product data.
  - Prices are displayed in XOF format.
  - Dashboard shows at least two different charts (sales trend, top products).
  - Admin/Staff role toggle changes UI access (e.g., Staff cannot delete products).
