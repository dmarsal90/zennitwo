import Link from 'next/link';
import { lang } from 'next/root-params';
import { StatusPage, statusAction, statusPrimaryAction } from '@/components/status-page';
import { getStatusCopy } from '@/i18n/status';

export default async function Forbidden() {
  const locale = await lang();
  const copy = getStatusCopy(locale);

  return (
    <StatusPage {...copy.forbidden}>
      <Link href={`/${locale}/shop`} className={statusPrimaryAction}>
        {copy.shop}
      </Link>
      <Link href={`/${locale}`} className={statusAction}>
        {copy.home}
      </Link>
    </StatusPage>
  );
}
