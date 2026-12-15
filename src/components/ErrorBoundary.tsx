import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'حدث خطأ غير متوقع في عرض الواجهة.' };
  }

  componentDidCatch(error: Error) {
    console.error('UI ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F2E9] dark:bg-[#101D2A] text-[#101D2A] dark:text-[#F6F2E9] p-6">
          <div className="max-w-lg w-full border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white/70 dark:bg-[#17212B] p-8 rounded-lg text-center space-y-4">
            <h2 className="text-2xl font-editorial font-bold">تعذّر إتمام العرض مؤقتاً</h2>
            <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
              واجهت الواجهة خطأ تقنياً غير متوقع. يمكنك إعادة تحميل الصفحة لاستئناف البحث.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md transition-opacity hover:opacity-90"
            >
              إعادة التحميل
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
