from config import TestingConfig
from app import create_app


def test_home_page_and_auth_navigation():
    app = create_app(TestingConfig, init_database=False)
    client = app.test_client()

    root_rules = [rule for rule in app.url_map.iter_rules() if rule.rule == "/"]
    assert len(root_rules) == 1

    home = client.get("/")
    assert home.status_code == 200
    page = home.get_data(as_text=True)
    assert "Vaultify" in page
    assert 'href="/login"' in page
    assert 'href="/register"' in page
    assert "Automatic cloud backup" in page

    stylesheet = client.get("/static/css/landing.css")
    assert stylesheet.status_code == 200
    css = stylesheet.get_data(as_text=True)
    assert "@keyframes landing-glow-drift" in css
    assert "prefers-reduced-motion: reduce" in css

    assert client.get("/login").status_code == 200
    assert client.get("/register").status_code == 200
