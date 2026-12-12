"""Run with Python Playwright against a local development server on port 3000."""
from shutil import which

from playwright.sync_api import sync_playwright

SIZES = [(320, 568), (390, 844), (768, 1024), (844, 390), (1024, 768), (1366, 768)]


def check_layout(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), page.url


def check_workspace(page, path):
    page.goto("http://localhost:3000" + path, wait_until="domcontentloaded")
    check_layout(page)
    page.locator("#openDemo").click()
    page.locator(".demo-label").wait_for()
    if path == "/admin":
        page.locator(".saas-table tbody tr").first.wait_for()

    toggle = page.locator(".menu-toggle")
    tabs = page.locator("#workspace-nav button")
    assert tabs.count() == 5
    for tab in tabs.all():
        if toggle.is_visible():
            toggle.click()
        tab.click()
        assert "active" in tab.get_attribute("class").split()
        check_layout(page)
        if page.locator("#tab-pos").is_visible():
            page.locator("#posDishGrid button[onclick^=addToCart]").first.click()
            ticket = page.locator(".ticket-links button").last
            if ticket.is_visible():
                ticket.click()
            assert page.locator("#ticketAmount").inner_text() != "₹0.00"
            page.locator(".btn-checkout").click(trial=True)
            check_layout(page)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    for width, height in SIZES:
        page = browser.new_page(viewport={"width": width, "height": height},
                                is_mobile=width <= 1000, has_touch=width <= 1000)
        page.set_default_timeout(6000)
        errors = []
        page.on("pageerror", lambda error: errors.append(error))
        page.goto("http://localhost:3000/", wait_until="domcontentloaded")
        page.locator("#root button").first.wait_for()
        check_layout(page)
        dock = page.locator(".homepage-access-bar button")
        dock.last.click()
        page.locator("#homeSignupBtn").click(trial=True)
        page.locator("#directSignupModal button").first.click()
        dock.first.click()
        page.locator("#root input:visible").first.wait_for()
        for path in ["/admin", "/os"]:
            check_workspace(page, path)
        assert not errors, errors
        page.close()
        print(width, height, "passed", flush=True)
    browser.close()
