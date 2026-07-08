import NoticeForm from "../../../components/NoticeForm";
import { prisma } from "../../../lib/prisma";

export async function getServerSideProps({ params }) {
  const id = parseInt(params.id, 10);

  if (isNaN(id)) {
    return { notFound: true };
  }

  const notice = await prisma.notice.findUnique({ where: { id } });

  if (!notice) {
    return { notFound: true };
  }

  return {
    props: {
      notice: JSON.parse(JSON.stringify(notice)),
    },
  };
}

export default function EditNoticePage({ notice }) {
  return <NoticeForm initialData={notice} noticeId={notice.id} />;
}
