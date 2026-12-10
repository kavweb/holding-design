import { useState } from 'react';
import { contact, underConstruction } from '../data/content';
import { Mail, Phone, MapPin, Send, Construction } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/10024.ir@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...data,
            _subject: 'درخواست جدید از سایت گروه صنعتی و سرمایه‌گذاری',
            _template: 'table',
          }),
        }
      );

    const result = await response.json();

    console.log('FormSubmit response:', result);

    if (String(result.success) === 'true') {
      setSent(true);
      form.reset();
    } else {
      setError(
        result.message || 'ارسال پیام ناموفق بود. لطفاً مجدداً تلاش کنید.'
      );
    }
    } catch (err) {
      setError('ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
        {contact.title}
      </h1>

      <p className="text-muted mb-12 max-w-2xl">
        برای درخواست همکاری تجاری، خرید اعتباری، صادرات یا سرمایه‌گذاری فرم زیر را تکمیل کنید.
      </p>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">

          {sent ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
              <h3 className="text-xl font-semibold text-emerald-400 mb-2">
                پیام شما با موفقیت ارسال شد
              </h3>
              <p className="text-muted text-sm">
                درخواست شما دریافت شد. کارشناسان ما در اسرع وقت با شما تماس خواهند گرفت.
              </p>

              <button
                onClick={() => setSent(false)}
                className="mt-5 text-amber-400 hover:text-amber-300 text-sm"
              >
                ارسال پیام جدید
              </button>
            </div>
          ) : (

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6 md:p-8 rounded-2xl bg-card border border-theme"
            >

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    نام و نام خانوادگی
                  </label>
                  <input
                    name="name"
                    required
                    className="w-full px-4 py-2.5 rounded-lg bg-body border border-theme text-primary focus:border-amber-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    شماره تماس
                  </label>
                  <input
                    name="phone"
                    required
                    type="tel"
                    dir="ltr"
                    className="w-full px-4 py-2.5 rounded-lg bg-body border border-theme text-primary focus:border-amber-500 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted mb-1.5">
                  ایمیل
                </label>
                <input
                  name="email"
                  type="email"
                  className="w-full px-4 py-2.5 rounded-lg bg-body border border-theme text-primary focus:border-amber-500 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm text-muted mb-1.5">
                  موضوع
                </label>
                <select
                  name="subject"
                  className="w-full px-4 py-2.5 rounded-lg bg-body border border-theme text-primary focus:border-amber-500 outline-none transition"
                >
                  <option>خرید / فروش فولاد</option>
                  <option>همکاری صادراتی</option>
                  <option>سرمایه‌گذاری</option>
                  <option>املاک و پروژه‌ها</option>
                  <option>سایر</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-muted mb-1.5">
                  پیام
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg bg-body border border-theme text-primary focus:border-amber-500 outline-none transition resize-none"
                />
              </div>

              {error && (
                <p className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold rounded-lg transition"
              >
                <Send className="w-4 h-4" />
                {loading ? 'در حال ارسال...' : 'ارسال درخواست'}
              </button>

            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-card border border-theme space-y-4">

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-primary">دفاتر</div>
                <div className="text-sm text-muted">
                  مشهد، بلوار امامت، حدفاصل امامت 33 و 35
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-primary mb-2">تلفن تماس</div>

            <div className="flex flex-col gap-2 text-sm" dir="rtl">
              <a
                href="tel:+989158589019"
                className="text-muted hover:text-amber-400 transition"
                dir="ltr"
              >
                ۰۹۱۵۸۵۸۹۰۱۹
              </a>

              <a
                href="tel:+989901171059"
                className="text-muted hover:text-amber-400 transition"
                dir="ltr"
              >
                ۰۹۹۰۱۱۷۱۰۵۹
              </a>
            </div>

              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-primary">ایمیل</div>
                <div className="text-sm text-muted" dir='ltr'>
                  10024.ir@gmail.com
                </div>
              </div>
            </div>

          </div>



        </div>
      </div>
    </div>
  );
}