import React from 'react';

/**
 * PageLayout Component
 * 
 * A global layout wrapper component that provides consistent width constraints
 * and responsive padding across the entire application.
 * 
 * @param children - The content to be wrapped
 * @param variant - Layout variant that determines max-width and padding
 *   - 'default': Standard content width (1152px) with responsive horizontal and vertical padding
 *   - 'full-width': No max-width constraint, no padding (for BreakingNews, etc.)
 *   - 'narrow': Narrower content width (896px) for content-heavy sections with responsive padding
 *   - 'wide': Wider content width (1280px) for hero sections with responsive padding
 * @param className - Additional CSS classes to apply to the container
 * 
 * @example
 * ```tsx
 * <PageLayout variant="default">
 *   <YourComponent />
 * </PageLayout>
 * 
 * <PageLayout variant="full-width">
 *   <BreakingNews />
 * </PageLayout>
 * ```
 */
interface PageLayoutProps {
  children: React.ReactNode;
  variant?: 'default' | 'full-width' | 'narrow' | 'wide';
  className?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({ 
  children, 
  variant = 'default',
  className = '' 
}) => {
  // Define max-width classes based on variant
  const getMaxWidthClass = () => {
    switch (variant) {
      case 'full-width':
        return 'max-w-none'; // No max-width constraint for full-width
      case 'narrow':
        return 'max-w-4xl'; // 896px - for content-heavy sections
      case 'wide':
        return 'max-w-7xl'; // 1280px - for hero sections
      case 'default':
      default:
        return 'max-w-6xl'; // 1152px - standard content width
    }
  };

  // Define padding classes based on variant
  const getPaddingClass = () => {
    switch (variant) {
      case 'full-width':
        return 'px-0 py-0'; // No padding for full-width
      case 'narrow':
      case 'wide':
      case 'default':
      default:
        return 'px-4 sm:px-6 lg:px-4 py-8 sm:py-10 lg:py-12'; // Responsive horizontal and vertical padding
    }
  };

  const containerClasses = `
    ${getMaxWidthClass()}
    mx-auto
    ${getPaddingClass()}
    ${className}
  `.trim();

  return (
    <div className={containerClasses}>
      {children}
    </div>
  );
};

export default PageLayout;
