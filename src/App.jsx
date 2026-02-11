import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, FileText, Package, Wrench, Beer, Users, Truck, User, X, Save, ChevronDown, Home, LogOut, Menu, BarChart3, AlertCircle, TrendingUp, Calendar } from 'lucide-react';

// Datos JSON iniciales
const initialData = {
  materias_primas: [
    {
      id_materia_prima: 1,
      codigo: "10001",
      nombre: "Malta Pale Ale",
      descripcion_corta: "Malta base para cervezas claras",
      descripcion_larga: "Malta base utilizada en estilos Pale Ale, IPA y Blonde Ale.",
      tipo_materia: "MALTA",
      subtipo: "Pale Ale",
      unidad_medida: "kg",
      stock_minimo: 200,
      stock_maximo: 2000,
      precio_promedio: 2.85,
      dias_vida_util: "2026-12-31",
      condiciones_especiales: "Almacenar en lugar seco y fresco",
      activo: true,
      anulado: false,
      fecha_creacion: "2026-01-10 10:30:00"
    },
    {
      id_materia_prima: 2,
      codigo: "10015",
      nombre: "Lúpulo Cascade",
      descripcion_corta: "Lúpulo aromático",
      descripcion_larga: "Lúpulo americano con notas cítricas y florales.",
      tipo_materia: "LUPULO",
      subtipo: "Cascade",
      unidad_medida: "kg",
      stock_minimo: 20,
      stock_maximo: 300,
      precio_promedio: 18.50,
      dias_vida_util: "2026-06-30",
      condiciones_especiales: "Conservar refrigerado",
      activo: true,
      anulado: false,
      fecha_creacion: "2026-01-12 09:15:00"
    }
  ],
  insumos: [
    {
      id_insumo: 1,
      codigo: "20001",
      nombre: "Lata aluminio 467ml",
      descripcion_corta: "Lata estándar",
      descripcion_larga: "Lata de aluminio para cerveza artesanal.",
      tipo_insumo: "LATA",
      capacidad: "467ml",
      material: "Aluminio",
      color: "Plateado",
      dimensiones: "6.6cm x 16cm",
      unidad_medida: "unidades",
      unidades_por_paquete: 100,
      stock_minimo: 5000,
      stock_maximo: 50000,
      activo: true,
      anulado: false,
      fecha_creacion: "2026-01-05 08:00:00"
    }
  ],
  repuestos: [
    {
      id_repuesto: 1,
      codigo: "12001",
      nombre: "Bomba centrifuga 1HP",
      descripcion_corta: "Bomba para trasiego",
      descripcion_larga: "Bomba utilizada para trasvasar mosto y cerveza.",
      tipo_repuesto: "BOMBA",
      marca: "BrewTech",
      modelo: "BT-100",
      compatibilidad: "Fermentadores 500L y 1000L",
      unidad_medida: "unidad",
      stock_minimo: 1,
      stock_maximo: 5,
      vida_util_estimada: 5000,
      activo: true,
      anulado: false,
      fecha_creacion: "2026-01-08 11:00:00"
    }
  ],
  productos_terminados: [
    {
      id_producto_terminado: 1,
      codigo: "50001",
      nombre: "Golden Ale 467ml",
      descripcion_corta: "Cerveza rubia refrescante",
      descripcion_larga: "Golden Ale artesanal de cuerpo liviano y aroma suave.",
      estilo_cerveza: "Golden Ale",
      presentacion: "Lata 467ml",
      contenido_neto: "467ml",
      contenido_alcohol: 4.8,
      amargor_ibu: 22,
      color_ebc: 8,
      color_descripcion: "Dorado",
      temperatura_servicio: "4-6 °C",
      maridaje: "Carnes blancas y pizzas",
      tiempo_fermentacion: 14,
      vida_util_dias: 180,
      precio_venta: 12000,
      codigo_barras: "7840001234567",
      activo: true,
      anulado: false,
      fecha_creacion: "2026-01-15 14:20:00"
    }
  ],
  clientes: [
    {
      id_cliente: 1,
      codigo: "0001",
      razon_social: "Distribuidora Central SRL",
      nombre_comercial: "DistriCentral",
      ruc: "80012345-6",
      tipo_cliente: "DISTRIBUIDOR",
      direccion: "Av. Mariscal López 1234",
      ciudad: "Asunción",
      pais: "Paraguay",
      telefono: "021123456",
      email: "compras@districentral.com",
      contacto_principal: "Juan Pérez",
      telefono_contacto: "0981123456",
      condicion_pago: "30 días",
      limite_credito: 50000000,
      descuento_general: 5,
      activo: true,
      fecha_creacion: "2026-01-01 09:00:00"
    }
  ],
  proveedores: [
    {
      id_proveedor: 1,
      codigo: "30001",
      razon_social: "Maltería del Sur SA",
      nombre_comercial: "MalteSur",
      ruc: "80123456-7",
      tipo_proveedor: "MATERIA_PRIMA",
      direccion: "Ruta 1 Km 15",
      ciudad: "San Lorenzo",
      pais: "Paraguay",
      telefono: "021654321",
      email: "ventas@maltesur.com",
      contacto_principal: "Ana Gómez",
      condicion_pago: "Contado",
      tiempo_entrega_dias: 5,
      calificacion: 4.7,
      activo: true,
      fecha_creacion: "2026-01-02 10:00:00"
    }
  ],
  personales: [
    {
      id_personal: 1,
      codigo: "60001",
      numero_documento: "4567890",
      nombre: "Carlos",
      apellido: "Benítez",
      cargo: "Maestro Cervecero",
      departamento: "Producción",
      fecha_ingreso: "2022-03-01",
      salario_mensual: 6500000,
      telefono: "021987654",
      email: "carlos.benitez@cerveceria.com",
      activo: true,
      fecha_creacion: "2026-01-01 08:30:00"
    }
  ]
};

const BreweryMVP = () => {
  const [selectedModule, setSelectedModule] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [currentItem, setCurrentItem] = useState(null);

  // Helper function to load data from localStorage
  const loadFromLocalStorage = (key, defaultValue) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return defaultValue;
    }
  };

  // Helper function to save data to localStorage
  const saveToLocalStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  };

  // Estados para cada módulo con localStorage
  const [materiasPrimas, setMateriasPrimas] = useState(() => 
    loadFromLocalStorage('materias_primas', initialData.materias_primas)
  );
  const [insumos, setInsumos] = useState(() => 
    loadFromLocalStorage('insumos', initialData.insumos)
  );
  const [repuestos, setRepuestos] = useState(() => 
    loadFromLocalStorage('repuestos', initialData.repuestos)
  );
  const [productosTerminados, setProductosTerminados] = useState(() => 
    loadFromLocalStorage('productos_terminados', initialData.productos_terminados)
  );
  const [clientes, setClientes] = useState(() => 
    loadFromLocalStorage('clientes', initialData.clientes)
  );
  const [proveedores, setProveedores] = useState(() => 
    loadFromLocalStorage('proveedores', initialData.proveedores)
  );
  const [personales, setPersonales] = useState(() => 
    loadFromLocalStorage('personales', initialData.personales)
  );

  // Sync to localStorage whenever data changes
  useEffect(() => {
    saveToLocalStorage('materias_primas', materiasPrimas);
  }, [materiasPrimas]);

  useEffect(() => {
    saveToLocalStorage('insumos', insumos);
  }, [insumos]);

  useEffect(() => {
    saveToLocalStorage('repuestos', repuestos);
  }, [repuestos]);

  useEffect(() => {
    saveToLocalStorage('productos_terminados', productosTerminados);
  }, [productosTerminados]);

  useEffect(() => {
    saveToLocalStorage('clientes', clientes);
  }, [clientes]);

  useEffect(() => {
    saveToLocalStorage('proveedores', proveedores);
  }, [proveedores]);

  useEffect(() => {
    saveToLocalStorage('personales', personales);
  }, [personales]);

  // Modal Component
  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    );
  };

  // Formulario para Materia Prima
  const MateriaPrimaForm = ({ item, onSave, onCancel }) => {
    const [formData, setFormData] = useState(item || {
      codigo: '',
      nombre: '',
      descripcion_corta: '',
      tipo_materia: 'MALTA',
      subtipo: '',
      unidad_medida: 'kg',
      stock_minimo: 0,
      stock_maximo: 0,
      precio_promedio: 0,
      condiciones_especiales: '',
      activo: true
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Código</label>
            <input
              type="text"
              value={formData.codigo}
              onChange={(e) => setFormData({...formData, codigo: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => setFormData({...formData, nombre: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Descripción Corta</label>
          <input
            type="text"
            value={formData.descripcion_corta}
            onChange={(e) => setFormData({...formData, descripcion_corta: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
            <select
              value={formData.tipo_materia}
              onChange={(e) => setFormData({...formData, tipo_materia: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="MALTA">Malta</option>
              <option value="LUPULO">Lúpulo</option>
              <option value="LEVADURA">Levadura</option>
              <option value="OTRO">Otro</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subtipo</label>
            <input
              type="text"
              value={formData.subtipo}
              onChange={(e) => setFormData({...formData, subtipo: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Mínimo</label>
            <input
              type="number"
              value={formData.stock_minimo}
              onChange={(e) => setFormData({...formData, stock_minimo: parseFloat(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Máximo</label>
            <input
              type="number"
              value={formData.stock_maximo}
              onChange={(e) => setFormData({...formData, stock_maximo: parseFloat(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Precio Promedio</label>
            <input
              type="number"
              step="0.01"
              value={formData.precio_promedio}
              onChange={(e) => setFormData({...formData, precio_promedio: parseFloat(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Condiciones Especiales</label>
          <textarea
            value={formData.condiciones_especiales}
            onChange={(e) => setFormData({...formData, condiciones_especiales: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="3"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Guardar
          </button>
        </div>
      </form>
    );
  };

  // Formulario para insumos

  const InsumoForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState(
    item || {
      codigo: '',
      nombre: '',
      tipo_insumo: 'ENVASE',
      capacidad: '',
      material: '',
      stock_minimo: 0,
      stock_maximo: 0,
      activo: true
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Código y Nombre */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Código</label>
          <input
            value={formData.codigo}
            onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Nombre</label>
          <input
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>
      </div>

      {/* Tipo de Insumo */}
      <div>
        <label className="block text-sm font-medium mb-2">Tipo de Insumo</label>
        <select
          value={formData.tipo_insumo}
          onChange={(e) => setFormData({ ...formData, tipo_insumo: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="ENVASE">Envase</option>
          <option value="ETIQUETA">Etiqueta</option>
          <option value="TAPA">Tapa</option>
          <option value="CAJA">Caja</option>
          <option value="OTRO">Otro</option>
        </select>
      </div>

      {/* Capacidad y Material */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Capacidad</label>
          <input
            value={formData.capacidad}
            onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="Ej: 500 ml"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Material</label>
          <input
            value={formData.material}
            onChange={(e) => setFormData({ ...formData, material: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="Ej: Vidrio, Plástico"
          />
        </div>
      </div>

      {/* Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Stock Mínimo</label>
          <input
            type="number"
            value={formData.stock_minimo}
            onChange={(e) => setFormData({ ...formData, stock_minimo: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Stock Máximo</label>
          <input
            type="number"
            value={formData.stock_maximo}
            onChange={(e) => setFormData({ ...formData, stock_maximo: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>
      </div>

      {/* Acciones */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border rounded-lg"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Guardar
        </button>
      </div>
    </form>
  );
};


  // Formulario para Repuesto
const RepuestoForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    codigo: item?.codigo ?? '',
    nombre: item?.nombre ?? '',
    categoria: item?.categoria ?? 'GENERAL',
    marca: item?.marca ?? '',
    modelo: item?.modelo ?? '',
    stock_actual: item?.stock_actual ?? 0,
    stock_minimo: item?.stock_minimo ?? 0,
    precio_unitario: item?.precio_unitario ?? 0,
    activo: item?.activo ?? true
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...formData,
      stock_actual: Number(formData.stock_actual),
      stock_minimo: Number(formData.stock_minimo),
      precio_unitario: Number(formData.precio_unitario)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Código - Nombre */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Código</label>
          <input
            value={formData.codigo}
            onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>
      </div>

      {/* Categoría */}
      <div>
        <label className="block text-sm font-medium mb-1">Categoría</label>
        <select
          value={formData.categoria}
          onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="GENERAL">General</option>
          <option value="ELECTRICO">Eléctrico</option>
          <option value="MECANICO">Mecánico</option>
          <option value="HIDRAULICO">Hidráulico</option>
        </select>
      </div>

      {/* Marca - Modelo */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Marca</label>
          <input
            value={formData.marca}
            onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Modelo</label>
          <input
            value={formData.modelo}
            onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>
      </div>

      {/* Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Stock Actual</label>
          <input
            type="number"
            min="0"
            value={formData.stock_actual}
            onChange={(e) => setFormData({ ...formData, stock_actual: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Stock Mínimo</label>
          <input
            type="number"
            min="0"
            value={formData.stock_minimo}
            onChange={(e) => setFormData({ ...formData, stock_minimo: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>
      </div>

      {/* Precio */}
      <div>
        <label className="block text-sm font-medium mb-1">Precio Unitario (₲)</label>
        <input
          type="number"
          min="0"
          value={formData.precio_unitario}
          onChange={(e) => setFormData({ ...formData, precio_unitario: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Acciones */}
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="px-6 py-2 border rounded-lg">
          Cancelar
        </button>
        <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg">
          Guardar
        </button>
      </div>

    </form>
  );
};

  // Formulario para personales
const PersonalForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    codigo: item?.codigo ?? '',
    nombre: item?.nombre ?? '',
    apellido: item?.apellido ?? '',
    numero_documento: item?.numero_documento ?? '',
    cargo: item?.cargo ?? '',
    departamento: item?.departamento ?? 'PRODUCCION',
    telefono: item?.telefono ?? '',
    email: item?.email ?? '',
    salario_mensual: item?.salario_mensual ?? 0,
    activo: item?.activo ?? true
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...formData,
      salario_mensual: Number(formData.salario_mensual)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Código */}
      <div>
        <label className="block text-sm font-medium mb-1">Código</label>
        <input
          value={formData.codigo}
          onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
          required
        />
      </div>

      {/* Nombre - Apellido */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Apellido</label>
          <input
            value={formData.apellido}
            onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>
      </div>

      {/* Documento */}
      <div>
        <label className="block text-sm font-medium mb-1">Documento</label>
        <input
          value={formData.numero_documento}
          onChange={(e) => setFormData({ ...formData, numero_documento: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Cargo */}
      <div>
        <label className="block text-sm font-medium mb-1">Cargo</label>
        <input
          value={formData.cargo}
          onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Departamento */}
      <div>
        <label className="block text-sm font-medium mb-1">Departamento</label>
        <select
          value={formData.departamento}
          onChange={(e) => setFormData({ ...formData, departamento: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="PRODUCCION">Producción</option>
          <option value="ADMINISTRACION">Administración</option>
          <option value="VENTAS">Ventas</option>
          <option value="LOGISTICA">Logística</option>
          <option value="TI">TI</option>
        </select>
      </div>

      {/* Teléfono */}
      <div>
        <label className="block text-sm font-medium mb-1">Teléfono</label>
        <input
          value={formData.telefono}
          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Salario */}
      <div>
        <label className="block text-sm font-medium mb-1">Salario Mensual (₲)</label>
        <input
          type="number"
          min="0"
          value={formData.salario_mensual}
          onChange={(e) => setFormData({ ...formData, salario_mensual: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Acciones */}
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="px-6 py-2 border rounded-lg">
          Cancelar
        </button>
        <button type="submit" className="px-6 py-2 bg-teal-600 text-white rounded-lg">
          Guardar
        </button>
      </div>

    </form>
  );
};


  // Formulario para productos

const ProductoForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState(
    item || {
      codigo: '',
      nombre: '',
      estilo_cerveza: 'LAGER',
      contenido_alcohol: 0,
      amargor_ibu: 0,
      volumen_ml: 0,
      precio_venta: 0,
      activo: true
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Código y Nombre */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Código</label>
          <input
            value={formData.codigo}
            onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Nombre</label>
          <input
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>
      </div>

      {/* Estilo */}
      <div>
        <label className="block text-sm font-medium mb-2">Estilo de Cerveza</label>
        <select
          value={formData.estilo_cerveza}
          onChange={(e) => setFormData({ ...formData, estilo_cerveza: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="LAGER">Lager</option>
          <option value="ALE">Ale</option>
          <option value="IPA">IPA</option>
          <option value="STOUT">Stout</option>
          <option value="PORTER">Porter</option>
        </select>
      </div>

      {/* ABV - IBU - Volumen */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">ABV (%)</label>
          <input
            type="number"
            step="0.1"
            value={formData.contenido_alcohol}
            onChange={(e) => setFormData({ ...formData, contenido_alcohol: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">IBU</label>
          <input
            type="number"
            value={formData.amargor_ibu}
            onChange={(e) => setFormData({ ...formData, amargor_ibu: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Volumen (ml)</label>
          <input
            type="number"
            value={formData.volumen_ml}
            onChange={(e) => setFormData({ ...formData, volumen_ml: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>
      </div>

      {/* Precio */}
      <div>
        <label className="block text-sm font-medium mb-2">Precio de Venta (₲)</label>
        <input
          type="number"
          value={formData.precio_venta}
          onChange={(e) => setFormData({ ...formData, precio_venta: Number(e.target.value) })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Acciones */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border rounded-lg"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-purple-600 text-white rounded-lg"
        >
          Guardar
        </button>
      </div>
    </form>
  );
};



  // Formulario para proveedor


const ProveedorForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    codigo: item?.codigo ?? '',
    razon_social: item?.razon_social ?? '',
    ruc: item?.ruc ?? '',
    tipo_proveedor: item?.tipo_proveedor ?? 'LOCAL',
    ciudad: item?.ciudad ?? '',
    direccion: item?.direccion ?? '',
    telefono: item?.telefono ?? '',
    email: item?.email ?? '',
    contacto_principal: item?.contacto_principal ?? '',
    calificacion: item?.calificacion ?? 3,
    activo: item?.activo ?? true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      calificacion: Number(formData.calificacion)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Código - Razón social */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Código</label>
          <input
            value={formData.codigo}
            onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Razón Social</label>
          <input
            value={formData.razon_social}
            onChange={(e) => setFormData({ ...formData, razon_social: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
        </div>
      </div>

      {/* RUC */}
      <div>
        <label className="block text-sm font-medium mb-1">RUC</label>
        <input
          value={formData.ruc}
          onChange={(e) => setFormData({ ...formData, ruc: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Tipo */}
      <div>
        <label className="block text-sm font-medium mb-1">Tipo de Proveedor</label>
        <select
          value={formData.tipo_proveedor}
          onChange={(e) => setFormData({ ...formData, tipo_proveedor: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="LOCAL">Local</option>
          <option value="NACIONAL">Nacional</option>
          <option value="INTERNACIONAL">Internacional</option>
        </select>
      </div>

      {/* Ciudad - Teléfono */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Ciudad</label>
          <input
            value={formData.ciudad}
            onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Teléfono</label>
          <input
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Contacto */}
      <div>
        <label className="block text-sm font-medium mb-1">Contacto Principal</label>
        <input
          value={formData.contacto_principal}
          onChange={(e) => setFormData({ ...formData, contacto_principal: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Calificación */}
      <div>
        <label className="block text-sm font-medium mb-1">Calificación (1 a 5)</label>
        <input
          type="number"
          min="1"
          max="5"
          value={formData.calificacion}
          onChange={(e) => setFormData({ ...formData, calificacion: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Acciones */}
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="px-6 py-2 border rounded-lg">
          Cancelar
        </button>
        <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg">
          Guardar
        </button>
      </div>

    </form>
  );
};


  // Formulario para Cliente
  const ClienteForm = ({ item, onSave, onCancel }) => {
    const [formData, setFormData] = useState(item || {
      codigo: '',
      razon_social: '',
      nombre_comercial: '',
      ruc: '',
      tipo_cliente: 'MINORISTA',
      direccion: '',
      ciudad: 'Asunción',
      telefono: '',
      email: '',
      contacto_principal: '',
      condicion_pago: 'Contado',
      limite_credito: 0,
      activo: true
    });

    return (
      <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Código</label>
            <input
              type="text"
              value={formData.codigo}
              onChange={(e) => setFormData({...formData, codigo: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">RUC</label>
            <input
              type="text"
              value={formData.ruc}
              onChange={(e) => setFormData({...formData, ruc: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Razón Social</label>
          <input
            type="text"
            value={formData.razon_social}
            onChange={(e) => setFormData({...formData, razon_social: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo Cliente</label>
            <select
              value={formData.tipo_cliente}
              onChange={(e) => setFormData({...formData, tipo_cliente: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="MAYORISTA">Mayorista</option>
              <option value="MINORISTA">Minorista</option>
              <option value="DISTRIBUIDOR">Distribuidor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Ciudad</label>
            <input
              type="text"
              value={formData.ciudad}
              onChange={(e) => setFormData({...formData, ciudad: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
            <input
              type="text"
              value={formData.telefono}
              onChange={(e) => setFormData({...formData, telefono: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={onCancel} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Cancelar
          </button>
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Save className="w-4 h-4" />
            Guardar
          </button>
        </div>
      </form>
    );
  };

  // Dashboard Stats
  const DashboardStats = () => (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard - Sistema Cervecería</h1>
        <p className="text-gray-600">Resumen general del sistema</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-lg text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">10K-19K</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Materias Primas</h3>
          <p className="text-3xl font-bold">{materiasPrimas.length}</p>
          <p className="text-sm opacity-90 mt-2">Productos registrados</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-lg text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">20K-29K</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Insumos</h3>
          <p className="text-3xl font-bold">{insumos.length}</p>
          <p className="text-sm opacity-90 mt-2">Productos registrados</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-lg text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Beer className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">50K-59K</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Productos</h3>
          <p className="text-3xl font-bold">{productosTerminados.length}</p>
          <p className="text-sm opacity-90 mt-2">Estilos de cerveza</p>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-6 rounded-lg text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-10 h-10 opacity-80" />
            <span className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">0-9K</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Clientes</h3>
          <p className="text-3xl font-bold">{clientes.length}</p>
          <p className="text-sm opacity-90 mt-2">Clientes activos</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Proveedores</p>
              <p className="text-2xl font-bold text-gray-800">{proveedores.length}</p>
            </div>
            <Truck className="w-8 h-8 text-indigo-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Repuestos</p>
              <p className="text-2xl font-bold text-gray-800">{repuestos.length}</p>
            </div>
            <Wrench className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Personal</p>
              <p className="text-2xl font-bold text-gray-800">{personales.length}</p>
            </div>
            <User className="w-8 h-8 text-teal-500" />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Actividad Reciente</h3>
        <div className="space-y-3">
          {materiasPrimas.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{item.nombre}</p>
                  <p className="text-sm text-gray-500">Código: {item.codigo}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500">{new Date(item.fecha_creacion).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // CRUD Table Component
  const CRUDTable = ({ data, columns, onEdit, onDelete, onAdd, title, subtitle, idField }) => {
    const filteredData = data.filter(item =>
      Object.values(item).some(val =>
        val?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    return (
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
              <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            </div>
            <button
              onClick={onAdd}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5" />
              Nuevo
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {columns.map((col, idx) => (
                  <th key={idx} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {col.header}
                  </th>
                ))}
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {col.render ? col.render(item) : item[col.field]}
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => onEdit(item)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <Edit2 className="w-4 h-4 inline" />
                    </button>
                    <button
                      onClick={() => onDelete(item[idField])}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t">
          <p className="text-sm text-gray-700">
            Mostrando {filteredData.length} de {data.length} registros
          </p>
        </div>
      </div>
    );
  };

  // CRUD Handlers - CORREGIDOS
  const handleSaveMateriaPrima = (formData) => {
    if (modalMode === 'create') {
      const newId = Math.max(...materiasPrimas.map(m => m.id_materia_prima), 0) + 1;
      const newItem = { 
        ...formData, 
        id_materia_prima: newId, 
        fecha_creacion: new Date().toISOString(),
        anulado: false
      };
      setMateriasPrimas([...materiasPrimas, newItem]);
    } else {
      setMateriasPrimas(materiasPrimas.map(m => 
        m.id_materia_prima === currentItem.id_materia_prima 
          ? { ...m, ...formData } 
          : m
      ));
    }
    setShowModal(false);
    setCurrentItem(null);
  };

const handleSaveProveedor = (formData) => {
  if (modalMode === 'create') {
    const newId =
      proveedores.length > 0
        ? Math.max(...proveedores.map(p => p.id_proveedor)) + 1
        : 1;

    setProveedores([
      ...proveedores,
      {
        ...formData,
        id_proveedor: newId,
        calificacion: Number(formData.calificacion),
        fecha_creacion: new Date().toISOString(),
        anulado: false
      }
    ]);
  } else {
    setProveedores(
      proveedores.map(p =>
        p.id_proveedor === currentItem.id_proveedor
          ? {
              ...p,
              ...formData,
              calificacion: Number(formData.calificacion)
            }
          : p
      )
    );
  }

  setShowModal(false);
  setCurrentItem(null);
};

  
const handleSaveRepuesto = (formData) => {
  if (modalMode === 'create') {
    const newId =
      repuestos.length > 0
        ? Math.max(...repuestos.map(r => r.id_repuesto)) + 1
        : 1;

    setRepuestos([
      ...repuestos,
      {
        ...formData,
        id_repuesto: newId,
        stock_actual: Number(formData.stock_actual),
        stock_minimo: Number(formData.stock_minimo),
        precio_unitario: Number(formData.precio_unitario),
        fecha_creacion: new Date().toISOString(),
        anulado: false
      }
    ]);
  } else {
    setRepuestos(
      repuestos.map(r =>
        r.id_repuesto === currentItem.id_repuesto
          ? {
              ...r,
              ...formData,
              stock_actual: Number(formData.stock_actual),
              stock_minimo: Number(formData.stock_minimo),
              precio_unitario: Number(formData.precio_unitario)
            }
          : r
      )
    );
  }

  setShowModal(false);
  setCurrentItem(null);
};


const handleSavePersonal = (formData) => {
  if (modalMode === 'create') {
    const newId =
      personales.length > 0
        ? Math.max(...personales.map(p => p.id_personal)) + 1
        : 1;

    setPersonales([
      ...personales,
      {
        ...formData,
        id_personal: newId,
        salario_mensual: Number(formData.salario_mensual),
        fecha_ingreso: new Date().toISOString(),
        anulado: false
      }
    ]);
  } else {
    setPersonales(
      personales.map(p =>
        p.id_personal === currentItem.id_personal
          ? {
              ...p,
              ...formData,
              salario_mensual: Number(formData.salario_mensual)
            }
          : p
      )
    );
  }

  setShowModal(false);
  setCurrentItem(null);
};

  
  // CRUD Handlers - CORREGIDOS


  const handleSaveProducto = (formData) => {
  if (modalMode === 'create') {
    const newId = Math.max(...productosTerminados.map(p => p.id_producto_terminado), 0) + 1;

    setProductosTerminados([
      ...productosTerminados,
      {
        ...formData,
        id_producto_terminado: newId,
        fecha_creacion: new Date().toISOString(),
        anulado: false
      }
    ]);
  } else {
    setProductosTerminados(
      productosTerminados.map(p =>
        p.id_producto_terminado === currentItem.id_producto_terminado
          ? { ...p, ...formData }
          : p
      )
    );
  }

  setShowModal(false);
  setCurrentItem(null);
};


  const handleSaveInsumo = (formData) => {
  if (modalMode === 'create') {
    const newId = Math.max(...insumos.map(i => i.id_insumo), 0) + 1;
    setInsumos([
      ...insumos,
      {
        ...formData,
        id_insumo: newId,
        fecha_creacion: new Date().toISOString(),
        anulado: false
      }
    ]);
  } else {
    setInsumos(
      insumos.map(i =>
        i.id_insumo === currentItem.id_insumo
          ? { ...i, ...formData }
          : i
      )
    );
  }

  setShowModal(false);
  setCurrentItem(null);
};


  const handleSaveCliente = (formData) => {
    if (modalMode === 'create') {
      const newId = Math.max(...clientes.map(c => c.id_cliente), 0) + 1;
      const newItem = {
        ...formData,
        id_cliente: newId,
        fecha_creacion: new Date().toISOString(),
        pais: 'Paraguay'
      };
      setClientes([...clientes, newItem]);
    } else {
      setClientes(clientes.map(c => 
        c.id_cliente === currentItem.id_cliente 
          ? { ...c, ...formData } 
          : c
      ));
    }
    setShowModal(false);
    setCurrentItem(null);
  };

  const handleDeleteMateriaPrima = (id) => {
    if (window.confirm('¿Está seguro de eliminar este registro?')) {
      setMateriasPrimas(materiasPrimas.filter(m => m.id_materia_prima !== id));
    }
  };

  const handleDeleteCliente = (id) => {
    if (window.confirm('¿Está seguro de eliminar este cliente?')) {
      setClientes(clientes.filter(c => c.id_cliente !== id));
    }
  };

  const handleDeleteInsumo = (id) => {
    if (window.confirm('¿Está seguro de eliminar este insumo?')) {
      setInsumos(insumos.filter(i => i.id_insumo !== id));
    }
  };

  const handleDeleteRepuesto = (id) => {
    if (window.confirm('¿Está seguro de eliminar este repuesto?')) {
      setRepuestos(repuestos.filter(r => r.id_repuesto !== id));
    }
  };

  const handleDeleteProducto = (id) => {
    if (window.confirm('¿Está seguro de eliminar este producto?')) {
      setProductosTerminados(productosTerminados.filter(p => p.id_producto_terminado !== id));
    }
  };

  const handleDeleteProveedor = (id) => {
    if (window.confirm('¿Está seguro de eliminar este proveedor?')) {
      setProveedores(proveedores.filter(p => p.id_proveedor !== id));
    }
  };

  const handleDeletePersonal = (id) => {
    if (window.confirm('¿Está seguro de eliminar este registro de personal?')) {
      setPersonales(personales.filter(p => p.id_personal !== id));
    }
  };

  // Render Content
  const renderContent = () => {
    switch (selectedModule) {
      case 'dashboard':
        return <DashboardStats />;

      case 'materia-prima':
        return (
          <>
            <CRUDTable
              data={materiasPrimas}
              title="Materias Primas"
              subtitle="Rango de códigos: 10.000 - 19.999"
              idField="id_materia_prima"
              columns={[
                { header: 'Código', field: 'codigo', render: (item) => <span className="font-mono font-semibold text-emerald-600">{item.codigo}</span> },
                { header: 'Nombre', field: 'nombre' },
                { header: 'Tipo', field: 'tipo_materia', render: (item) => <span className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded text-xs">{item.tipo_materia}</span> },
                { header: 'Subtipo', field: 'subtipo' },
                { header: 'Stock Min', field: 'stock_minimo' },
                { header: 'Stock Max', field: 'stock_maximo' },
                { header: 'Precio', field: 'precio_promedio', render: (item) => `$ ${item.precio_promedio}` },
              ]}
              onEdit={(item) => {
                setCurrentItem(item);
                setModalMode('edit');
                setShowModal(true);
              }}
              onDelete={handleDeleteMateriaPrima}
              onAdd={() => {
                setCurrentItem(null);
                setModalMode('create');
                setShowModal(true);
              }}
            />
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={modalMode === 'create' ? 'Nueva Materia Prima' : 'Editar Materia Prima'}>
              <MateriaPrimaForm
                item={currentItem}
                onSave={handleSaveMateriaPrima}
                onCancel={() => setShowModal(false)}
              />
            </Modal>
          </>
        );

      case 'insumos':
        return (
          <>
            <CRUDTable
              data={insumos}
              title="Insumos"
              subtitle="Rango de códigos: 20.000 - 29.999"
              idField="id_insumo"
              columns={[
                { header: 'Código', field: 'codigo', render: (item) => <span className="font-mono font-semibold text-blue-600">{item.codigo}</span> },
                { header: 'Nombre', field: 'nombre' },
                { header: 'Tipo', field: 'tipo_insumo', render: (item) => <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">{item.tipo_insumo}</span> },
                { header: 'Capacidad', field: 'capacidad' },
                { header: 'Material', field: 'material' },
                { header: 'Stock Min', field: 'stock_minimo', render: (item) => item.stock_minimo.toLocaleString() },
              ]}
              onEdit={(item) => {
                setCurrentItem(item);
                setModalMode('edit');
                setShowModal(true);
              }}
              onDelete={handleDeleteInsumo}
              onAdd={() => {
                setCurrentItem(null);
                setModalMode('create');
                setShowModal(true);
              }}
            />

            <Modal
              isOpen={showModal}
              onClose={() => setShowModal(false)}
              title={modalMode === 'create' ? 'Nuevo Insumo' : 'Editar Insumo'}
            >
              <InsumoForm
                item={currentItem}
                onSave={handleSaveInsumo}
                onCancel={() => setShowModal(false)}
              />
            </Modal>
          </>
        );


      case 'repuestos':
  return (
    <>
      <CRUDTable
        data={repuestos}
        title="Repuestos"
        subtitle="Rango de códigos: 40.000 - 49.999"
        idField="id_repuesto"
        columns={[
          {
            header: 'Código',
            field: 'codigo',
            render: (item) => (
              <span className="font-mono font-semibold text-orange-600">
                {item.codigo}
              </span>
            )
          },
          { header: 'Nombre', field: 'nombre' },
          {
            header: 'Categoría',
            field: 'categoria',
            render: (item) => (
              <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">
                {item.categoria}
              </span>
            )
          },
          { header: 'Marca', field: 'marca' },
          {
            header: 'Stock',
            field: 'stock_actual',
            render: (item) => item.stock_actual ?? 0
          },
          {
            header: 'Precio',
            field: 'precio_unitario',
            render: (item) =>
              `₲ ${(item.precio_unitario ?? 0).toLocaleString()}`
          }
        ]}
        onEdit={(item) => {
          setCurrentItem(item);
          setModalMode('edit');
          setShowModal(true);
        }}
        onDelete={handleDeleteRepuesto}
        onAdd={() => {
          setCurrentItem(null);
          setModalMode('create');
          setShowModal(true);
        }}
      />

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalMode === 'create' ? 'Nuevo Repuesto' : 'Editar Repuesto'}
      >
        <RepuestoForm
          item={currentItem}
          onSave={handleSaveRepuesto}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </>
  );



      case 'productos':
        return (
          <>
            <CRUDTable
              data={productosTerminados}
              title="Productos Terminados"
              subtitle="Rango de códigos: 50.000 - 59.999"
              idField="id_producto_terminado"
              columns={[
                { header: 'Código', field: 'codigo', render: (item) => <span className="font-mono font-semibold text-purple-600">{item.codigo}</span> },
                { header: 'Nombre', field: 'nombre' },
                { header: 'Estilo', field: 'estilo_cerveza', render: (item) => <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">{item.estilo_cerveza}</span> },
                { header: 'ABV', field: 'contenido_alcohol', render: (item) => `${item.contenido_alcohol}%` },
                { header: 'IBU', field: 'amargor_ibu' },
                { header: 'Precio', field: 'precio_venta', render: (item) => `₲ ${item.precio_venta.toLocaleString()}` },
              ]}
              onEdit={(item) => {
                setCurrentItem(item);
                setModalMode('edit');
                setShowModal(true);
              }}
              onDelete={handleDeleteProducto}
              onAdd={() => {
                setCurrentItem(null);
                setModalMode('create');
                setShowModal(true);
              }}
            />

            <Modal
              isOpen={showModal}
              onClose={() => setShowModal(false)}
              title={modalMode === 'create' ? 'Nuevo Producto' : 'Editar Producto'}
            >
              <ProductoForm
                item={currentItem}
                onSave={handleSaveProducto}
                onCancel={() => setShowModal(false)}
              />
            </Modal>
          </>
        );

      case 'clientes':
        return (
          <>
            <CRUDTable
              data={clientes}
              title="Clientes"
              subtitle="Rango de códigos: 0 - 9.999"
              idField="id_cliente"
              columns={[
                { header: 'Código', field: 'codigo', render: (item) => <span className="font-mono font-semibold text-pink-600">{item.codigo}</span> },
                { header: 'Razón Social', field: 'razon_social' },
                { header: 'RUC', field: 'ruc' },
                { header: 'Tipo', field: 'tipo_cliente', render: (item) => <span className="px-2 py-1 bg-pink-100 text-pink-800 rounded text-xs">{item.tipo_cliente}</span> },
                { header: 'Ciudad', field: 'ciudad' },
                { header: 'Teléfono', field: 'telefono' },
              ]}
              onEdit={(item) => {
                setCurrentItem(item);
                setModalMode('edit');
                setShowModal(true);
              }}
              onDelete={handleDeleteCliente}
              onAdd={() => {
                setCurrentItem(null);
                setModalMode('create');
                setShowModal(true);
              }}
            />
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={modalMode === 'create' ? 'Nuevo Cliente' : 'Editar Cliente'}>
              <ClienteForm
                item={currentItem}
                onSave={handleSaveCliente}
                onCancel={() => setShowModal(false)}
              />
            </Modal>
          </>
        );

      case 'proveedores':
          return (
            <>
              <CRUDTable
                data={proveedores}
                title="Proveedores"
                subtitle="Rango de códigos: 30.000 - 39.999"
                idField="id_proveedor"
                columns={[
                  {
                    header: 'Código',
                    field: 'codigo',
                    render: (item) => (
                      <span className="font-mono font-semibold text-indigo-600">
                        {item.codigo}
                      </span>
                    )
                  },
                  { header: 'Razón Social', field: 'razon_social' },
                  { header: 'RUC', field: 'ruc' },
                  {
                    header: 'Tipo',
                    field: 'tipo_proveedor',
                    render: (item) => (
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs">
                        {item.tipo_proveedor}
                      </span>
                    )
                  },
                  { header: 'Ciudad', field: 'ciudad' },
                  { header: 'Contacto', field: 'contacto_principal' },
                  {
                    header: 'Calificación',
                    field: 'calificacion',
                    render: (item) => `⭐ ${(item.calificacion ?? 0)}`
                  }
                ]}
                onEdit={(item) => {
                  setCurrentItem(item);
                  setModalMode('edit');
                  setShowModal(true);
                }}
                onDelete={handleDeleteProveedor}
                onAdd={() => {
                  setCurrentItem(null);
                  setModalMode('create');
                  setShowModal(true);
                }}
              />

              <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title={modalMode === 'create' ? 'Nuevo Proveedor' : 'Editar Proveedor'}
              >
                <ProveedorForm
                  item={currentItem}
                  onSave={handleSaveProveedor}
                  onCancel={() => setShowModal(false)}
                />
              </Modal>
            </>
          );


      case 'personales':
          return (
            <>
              <CRUDTable
                data={personales}
                title="Personal"
                subtitle="Rango de códigos: 60.000 - 69.999"
                idField="id_personal"
                columns={[
                  {
                    header: 'Código',
                    field: 'codigo',
                    render: (item) => (
                      <span className="font-mono font-semibold text-teal-600">
                        {item.codigo}
                      </span>
                    )
                  },
                  {
                    header: 'Nombre',
                    field: 'nombre',
                    render: (item) => `${item.nombre} ${item.apellido}`
                  },
                  { header: 'Documento', field: 'numero_documento' },
                  { header: 'Cargo', field: 'cargo' },
                  {
                    header: 'Departamento',
                    field: 'departamento',
                    render: (item) => (
                      <span className="px-2 py-1 bg-teal-100 text-teal-800 rounded text-xs">
                        {item.departamento}
                      </span>
                    )
                  },
                  {
                    header: 'Salario',
                    field: 'salario_mensual',
                    render: (item) =>
                      `₲ ${(item.salario_mensual ?? 0).toLocaleString()}`
                  }
                ]}
                onEdit={(item) => {
                  setCurrentItem(item);
                  setModalMode('edit');
                  setShowModal(true);
                }}
                onDelete={handleDeletePersonal}
                onAdd={() => {
                  setCurrentItem(null);
                  setModalMode('create');
                  setShowModal(true);
                }}
              />

              <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title={modalMode === 'create' ? 'Nuevo Personal' : 'Editar Personal'}
              >
                <PersonalForm
                  item={currentItem}
                  onSave={handleSavePersonal}
                  onCancel={() => setShowModal(false)}
                />
              </Modal>
            </>
          );


      default:
        return <DashboardStats />;
    }
  };

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'materia-prima', name: 'Materia Prima', icon: Package, color: 'text-emerald-600' },
    { id: 'insumos', name: 'Insumos', icon: Package, color: 'text-blue-600' },
    { id: 'repuestos', name: 'Repuestos', icon: Wrench, color: 'text-orange-600' },
    { id: 'productos', name: 'Productos', icon: Beer, color: 'text-purple-600' },
    { id: 'clientes', name: 'Clientes', icon: Users, color: 'text-pink-600' },
    { id: 'proveedores', name: 'Proveedores', icon: Truck, color: 'text-indigo-600' },
    { id: 'personales', name: 'Personal', icon: User, color: 'text-teal-600' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          {isSidebarOpen && (
            <div>
              <h1 className="text-xl font-bold">🍺 Cervecería</h1>
              <p className="text-xs text-gray-400">Sistema de Gestión</p>
            </div>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-800 rounded">
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="p-4 flex-1">
          {menuItems.map(item => (
            <div
              key={item.id}
              onClick={() => {
                setSelectedModule(item.id);
                setSearchTerm('');
              }}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer mb-2 transition ${
                selectedModule === item.id ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {isSidebarOpen && <span className="text-sm">{item.name}</span>}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-3 p-3 hover:bg-gray-800 rounded-lg cursor-pointer">
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Cerrar Sesión</span>}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {menuItems.find(m => m.id === selectedModule)?.name || 'Dashboard'}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-700">Admin</div>
                <div className="text-xs text-gray-500">Administrador</div>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                A
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default BreweryMVP;