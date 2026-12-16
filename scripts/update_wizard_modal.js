/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../app/(shell)/dashboard/_components/CreateSiteWizardModal.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// Add import
if (!content.includes('import { useTranslations } from "next-intl"')) {
    content = content.replace(
        'import { useRouter } from "next/navigation";',
        'import { useRouter } from "next/navigation";\nimport { useTranslations } from "next-intl";'
    );
}

// Add hooks
if (!content.includes('const t = useTranslations("Wizard");')) {
    content = content.replace(
        'const router = useRouter();',
        `const router = useRouter();

  const t = useTranslations("Wizard");
  const safeT = (key: string, fallback: string) => {
    try {
      return t.has(key) ? t(key) : fallback;
    } catch {
      return fallback;
    }
  };

  const businessLabel = (id: string, fallback: string) => safeT(\`business.\${id}.name\`, fallback);
  const businessDescription = (id: string, fallback: string) => safeT(\`business.\${id}.description\`, fallback);
  const businessBadge = (id: string, fallback: string) => safeT(\`business.\${id}.badge\`, fallback);
  const versionLabel = (id: string, fallback: string) => safeT(\`versions.\${id}.name\`, fallback);
  const versionDescription = (id: string, fallback: string) => safeT(\`versions.\${id}.description\`, fallback);`
    );
}

// Replace business type renderings
content = content.replace(/{biz\.name}/g, '{businessLabel(biz.id, biz.name)}');
content = content.replace(/{biz\.description}/g, '{businessDescription(biz.id, biz.description)}');
content = content.replace(/{biz\.badge}/g, '{businessBadge(biz.id, biz.badge)}');
content = content.replace(/Pilih Versi Template {currentBusinessObj\.name}/g, 'Pilih Versi Template {businessLabel(currentBusinessObj.id, currentBusinessObj.name)}');

// Replace version renderings
content = content.replace(/{ver\.name}/g, '{versionLabel(ver.versionId, ver.name)}');
content = content.replace(/{ver\.description}/g, '{versionDescription(ver.versionId, ver.description)}');
content = content.replace(/{ver\.badge}/g, '{safeT(`versions.${ver.versionId}.badge`, ver.badge)}');

// Replace layout renderings
content = content.replace(/{layout\.name}/g, '{safeT(`layouts.${layout.id}.name`, layout.name)}');
content = content.replace(/{layout\.badge}/g, '{safeT(`layouts.${layout.id}.badge`, layout.badge)}');
content = content.replace(/{layout\.description}/g, '{safeT(`layouts.${layout.id}.description`, layout.description)}');

// Replace color renderings
content = content.replace(/{preset\.name}/g, '{safeT(`colors.${preset.id}.name`, preset.name)}');
content = content.replace(/{preset\.badge}/g, '{safeT(`colors.${preset.id}.badge`, preset.badge)}');

fs.writeFileSync(targetFile, content);
console.log('Wizard Modal updated!');
