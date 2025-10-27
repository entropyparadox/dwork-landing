const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function captureScreenshots() {
  // 스크린샷 저장 디렉토리 생성
  const screenshotsDir = path.join(__dirname, '..', 'landing-page', 'assets', 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  console.log('🚀 브라우저 시작...');
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 2 // 고해상도 스크린샷
  });
  const page = await context.newPage();

  try {
    console.log('📱 D.WORK 사이트 접속 중...');
    await page.goto('https://dwork-git-feat-demo-martian-dev.vercel.app/', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    // 초기 화면 캡처
    console.log('📸 초기 화면 캡처...');
    await page.screenshot({
      path: path.join(screenshotsDir, '00-initial.png'),
      fullPage: true
    });

    // "데모 계정으로 로그인" 버튼 찾기 및 클릭
    console.log('🔑 데모 계정 로그인 시도...');

    // 여러 가능한 선택자 시도
    const loginSelectors = [
      'button:has-text("데모 계정으로 로그인")',
      'button:has-text("데모")',
      'a:has-text("데모 계정으로 로그인")',
      'a:has-text("데모")',
      '[data-testid="demo-login"]',
      '.demo-login'
    ];

    let loginSuccess = false;
    for (const selector of loginSelectors) {
      try {
        const button = await page.locator(selector).first();
        if (await button.isVisible({ timeout: 2000 })) {
          console.log(`✅ 로그인 버튼 발견: ${selector}`);
          await button.click();
          await page.waitForTimeout(3000); // 로그인 처리 대기
          loginSuccess = true;
          break;
        }
      } catch (e) {
        continue;
      }
    }

    if (!loginSuccess) {
      console.log('⚠️  데모 로그인 버튼을 찾지 못했습니다. 현재 페이지 상태로 계속 진행합니다.');
    } else {
      console.log('✅ 데모 계정 로그인 완료!');
    }

    // 로그인 후 대시보드 캡처
    console.log('📸 대시보드 캡처...');
    await page.waitForTimeout(2000);
    await page.screenshot({
      path: path.join(screenshotsDir, '01-dashboard.png'),
      fullPage: true
    });

    // 네비게이션 메뉴 찾기 및 각 페이지 캡처
    const pages = [
      { name: '스터디로그', selectors: ['a:has-text("스터디로그")', '[href*="study"]', 'nav a:nth-child(1)'], filename: '02-studylog.png' },
      { name: '팀', selectors: ['a:has-text("팀")', '[href*="team"]', 'nav a:nth-child(2)'], filename: '03-team.png' },
      { name: '게임', selectors: ['a:has-text("게임")', '[href*="game"]', 'nav a:nth-child(3)'], filename: '04-game.png' },
      { name: '리포트', selectors: ['a:has-text("리포트")', '[href*="report"]', 'nav a:nth-child(4)'], filename: '05-report.png' },
      { name: '프로필', selectors: ['a:has-text("프로필")', '[href*="profile"]', 'nav a:nth-child(5)'], filename: '06-profile.png' }
    ];

    for (const pageInfo of pages) {
      try {
        console.log(`📱 ${pageInfo.name} 페이지로 이동 중...`);

        let navigated = false;
        for (const selector of pageInfo.selectors) {
          try {
            const link = await page.locator(selector).first();
            if (await link.isVisible({ timeout: 2000 })) {
              await link.click();
              await page.waitForTimeout(2000);
              navigated = true;
              break;
            }
          } catch (e) {
            continue;
          }
        }

        if (navigated) {
          console.log(`📸 ${pageInfo.name} 화면 캡처...`);
          await page.screenshot({
            path: path.join(screenshotsDir, pageInfo.filename),
            fullPage: true
          });
        } else {
          console.log(`⚠️  ${pageInfo.name} 페이지 링크를 찾지 못했습니다.`);
        }
      } catch (error) {
        console.log(`⚠️  ${pageInfo.name} 캡처 실패:`, error.message);
      }
    }

    console.log('✅ 모든 스크린샷 캡처 완료!');
    console.log(`📁 저장 위치: ${screenshotsDir}`);

  } catch (error) {
    console.error('❌ 오류 발생:', error);
  } finally {
    await browser.close();
  }
}

captureScreenshots().catch(console.error);
