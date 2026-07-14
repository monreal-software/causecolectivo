# Cauce Colectivo

Sitio web oficial de **Cauce Colectivo**, organización ciudadana de la Región de O'Higgins, Chile.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Hosting**: Vercel (Hobby plan)

## Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run start
```

## Estructura

```
src/
├── app/                    # Páginas (App Router)
│   ├── layout.tsx          # Layout raíz
│   ├── page.tsx            # Home
│   └── not-found.tsx       # 404
├── components/
│   ├── home/               # Secciones de la Home
│   ├── layout/             # Header, Footer
│   └── ui/                 # Componentes reutilizables
├── lib/
│   ├── data/               # Mock data (contenido)
│   ├── constants.ts        # Constantes del sitio
│   └── utils.ts            # Utilidades
└── types/                  # Interfaces TypeScript
```

## Despliegue

El sitio se despliega automáticamente en Vercel al hacer push a `main`.

1. Push a GitHub
2. Vercel detecta el cambio
3. Build automático (~30 segundos)
4. Sitio en vivo

## Licencia

Propiedad de Cauce Colectivo.
